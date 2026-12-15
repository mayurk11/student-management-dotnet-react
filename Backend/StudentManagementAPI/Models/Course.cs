using System;
using System.Collections.Generic;

namespace StudentManagementAPI.Models;

public partial class Course
{
    public int CourseId { get; set; }

    public string CourseName { get; set; } = null!;

    public string Duration { get; set; } = null!;

    public decimal Fees { get; set; }

    public virtual ICollection<Student> Students { get; set; } = new List<Student>();
}
