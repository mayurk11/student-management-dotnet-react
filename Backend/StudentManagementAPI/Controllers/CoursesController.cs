
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentManagementAPI.Data;
using StudentManagementAPI.DTOs;
using StudentManagementAPI.Models;

namespace StudentManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CoursesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        // Constructor Injection
        public CoursesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/courses
        [HttpGet]
        public async Task<IActionResult> GetAllCourses()
        {
            var courses = await _context.Courses
                .AsNoTracking()
                .Select(c => new
                {
                    c.CourseId,
                    c.CourseName,
                    c.Duration,
                    c.Fees,
                    TotalStudents = c.Students.Count()
                })
                .ToListAsync();

            return Ok(courses);
        }

        // GET: api/courses/1
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetCourseById(int id)
        {
            var course = await _context.Courses
                .AsNoTracking()
                .Where(c => c.CourseId == id)
                .Select(c => new
                {
                    c.CourseId,
                    c.CourseName,
                    c.Duration,
                    c.Fees,
                    TotalStudents = c.Students.Count()
                })
                .FirstOrDefaultAsync();

            if (course == null)
            {
                return NotFound("Course not found.");
            }

            return Ok(course);
        }

        // POST: api/courses
        [HttpPost]
        public async Task<IActionResult> CreateCourse(
            [FromBody] CreateCourseDto dto)
        {
            bool courseExists = await _context.Courses
                .AnyAsync(c => c.CourseName == dto.CourseName);

            if (courseExists)
            {
                return Conflict("Course already exists.");
            }

            var course = new Course
            {
                CourseName = dto.CourseName,
                Duration = dto.Duration,
                Fees = dto.Fees
            };

            _context.Courses.Add(course);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetCourseById),
                new { id = course.CourseId },
                course
            );
        }

        // PUT: api/courses/1
        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateCourse(
            int id,
            [FromBody] CreateCourseDto dto)
        {
            var course = await _context.Courses
                .FirstOrDefaultAsync(c => c.CourseId == id);

            if (course == null)
            {
                return NotFound("Course not found.");
            }

            bool courseExists = await _context.Courses
                .AnyAsync(c => c.CourseName == dto.CourseName
                            && c.CourseId != id);

            if (courseExists)
            {
                return Conflict("Course name already exists.");
            }

            course.CourseName = dto.CourseName;
            course.Duration = dto.Duration;
            course.Fees = dto.Fees;

            await _context.SaveChangesAsync();

            return Ok("Course updated successfully.");
        }

        // DELETE: api/courses/1
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteCourse(int id)
        {
            var course = await _context.Courses
                .FirstOrDefaultAsync(c => c.CourseId == id);

            if (course == null)
            {
                return NotFound("Course not found.");
            }

            // Check whether students are assigned
            bool hasStudents = await _context.Students
                .AnyAsync(s => s.CourseId == id);

            if (hasStudents)
            {
                return Conflict(
                    "Cannot delete course. Students are assigned to this course."
                );
            }

            _context.Courses.Remove(course);

            await _context.SaveChangesAsync();

            return Ok("Course deleted successfully.");
        }
    }
}
