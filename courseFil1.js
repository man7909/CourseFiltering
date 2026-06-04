function filterCourses() {
    const courses = ["Mern", "Mean", "Machine learning", "Node.js","React"];

    return courses.filter(course => course.includes("React"));
}

module.exports = filterCourses;