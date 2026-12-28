using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentManagementAPI.Data;

namespace StudentManagementAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public DashboardController(
            ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetDashboard()
        {
            var totalStudents =
                await _context.Students.CountAsync();

            var totalCourses =
                await _context.Courses.CountAsync();

            var maleStudents =
                await _context.Students
                    .CountAsync(s => s.Gender == "Male");

            var femaleStudents =
                await _context.Students
                    .CountAsync(s => s.Gender == "Female");

            var recentStudents =
                await _context.Students
                    .OrderByDescending(s => s.StudentId)
                    .Take(5)
                    .Select(s => new
                    {
                        s.StudentId,
                        s.FullName,
                        s.Email,
                        s.Gender,
                        CourseName = s.Course.CourseName
                    })
                    .ToListAsync();

            return Ok(new
            {
                TotalStudents = totalStudents,
                TotalCourses = totalCourses,
                MaleStudents = maleStudents,
                FemaleStudents = femaleStudents,
                RecentStudents = recentStudents
            });
        }
    }
}