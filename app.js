<script>
    async function fetchCourses() {
        const container = document.getElementById('course-container');
        try {
            const response = await fetch('http://127.0.0.1:8000/api/courses');
            const courses = await response.json();
            
            // Purana hardcoded HTML hata kar naya inject karein
            container.innerHTML = courses.map(course => `
                <div class="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <h3 class="font-bold text-xl mb-2">${course.title}</h3>
                    <p class="text-gray-600 mb-4">Instructor: ${course.instructor}</p>
                    <div class="w-full bg-gray-200 rounded-full h-2.5">
                        <div class="bg-indigo-600 h-2.5 rounded-full" style="width: ${course.progress}%"></div>
                    </div>
                    <span class="text-sm text-gray-500 mt-2 block">${course.progress}% Completed</span>
                </div>
            `).join('');
        } catch (error) {
            container.innerHTML = "<p>Error loading courses. Start your Python server!</p>";
        }
    }
    fetchCourses();
</script>
