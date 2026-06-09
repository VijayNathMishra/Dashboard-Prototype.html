<script>
    async function loadCourses() {
        try {
            // Fetch data from the Python API
            const response = await fetch('http://127.0.0.1:8000/api/courses');
            const courses = await response.json();

            // Logic to inject courses into your HTML goes here
            console.log("Data received:", courses);
            
            // Example: Loop through 'courses' and inject into the DOM
            // document.getElementById('course-container').innerHTML = ...
        } catch (error) {
            console.error("Error fetching courses:", error);
        }
    }

    // Call the function on page load
    window.onload = loadCourses;
</script>
