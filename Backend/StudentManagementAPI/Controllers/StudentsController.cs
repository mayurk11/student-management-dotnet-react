
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentManagementAPI.Data;
using StudentManagementAPI.DTOs;
using StudentManagementAPI.Models;

namespace StudentManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        // Constructor Injection
        public StudentsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/students
        [HttpGet]
        public async Task<IActionResult> GetAllStudents()
        {
            var students = await _context.Students
                .AsNoTracking()
                .Include(s => s.Course)
                .Select(s => new
                {
                    s.StudentId,
                    s.FullName,
                    s.Email,
                    s.Phone,
                    s.DateOfBirth,
                    s.Gender,
                    s.CourseId,
                    CourseName = s.Course.CourseName
                })
                .ToListAsync();

            return Ok(students);
        }

        // GET: api/students/1
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetStudentById(int id)
        {
            var student = await _context.Students
                .AsNoTracking()
                .Where(s => s.StudentId == id)
                .Select(s => new
                {
                    s.StudentId,
                    s.FullName,
                    s.Email,
                    s.Phone,
                    s.DateOfBirth,
                    s.Gender,
                    s.CourseId,
                    CourseName = s.Course.CourseName
                })
                .FirstOrDefaultAsync();

            if (student == null)
            {
                return NotFound("Student not found");
            }

            return Ok(student);
        }


        // POST: api/students
        [HttpPost]
        public async Task<IActionResult> CreateStudent(
            [FromBody] CreateStudentDto dto)
        {
            // Check duplicate email
            bool emailExists = await _context.Students
                .AnyAsync(s => s.Email == dto.Email);

            if (emailExists)
            {
                return Conflict("Email already exists.");
            }

            // Check whether course exists
            bool courseExists = await _context.Courses
                .AnyAsync(c => c.CourseId == dto.CourseId);

            if (!courseExists)
            {
                return BadRequest("Invalid CourseId.");
            }

            // Create Student object
            var student = new Student
            {
                FullName = dto.FullName,
                Email = dto.Email,
                Phone = dto.Phone,
                DateOfBirth = dto.DateOfBirth,
                Gender = dto.Gender,
                CourseId = dto.CourseId
            };

            // Insert into database
            _context.Students.Add(student);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetStudentById),
                new { id = student.StudentId },
                student
            );
        }



        // PUT: api/students/5
        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateStudent(
            int id,
            [FromBody] CreateStudentDto dto)
        {
            // Find existing student
            var student = await _context.Students
                .FirstOrDefaultAsync(s => s.StudentId == id);

            if (student == null)
            {
                return NotFound("Student not found.");
            }

            // Check duplicate email
            bool emailExists = await _context.Students
                .AnyAsync(s => s.Email == dto.Email && s.StudentId != id);

            if (emailExists)
            {
                return Conflict("Email already exists.");
            }

            // Check course exists
            bool courseExists = await _context.Courses
                .AnyAsync(c => c.CourseId == dto.CourseId);

            if (!courseExists)
            {
                return BadRequest("Invalid CourseId.");
            }

            // Update student properties
            student.FullName = dto.FullName;
            student.Email = dto.Email;
            student.Phone = dto.Phone;
            student.DateOfBirth = dto.DateOfBirth;
            student.Gender = dto.Gender;
            student.CourseId = dto.CourseId;

            // Save changes
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Student updated successfully.",
                student
            });
        }


        // DELETE: api/students/5
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteStudent(int id)
        {
            // Find student
            var student = await _context.Students
                .FirstOrDefaultAsync(s => s.StudentId == id);

            // Check student exists
            if (student == null)
            {
                return NotFound("Student not found.");
            }

            // Remove student
            _context.Students.Remove(student);

            // Save changes
            await _context.SaveChangesAsync();

            return Ok("Student deleted successfully.");
        }


    }
}
