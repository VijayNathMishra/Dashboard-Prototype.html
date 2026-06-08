from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Enable CORS so your local HTML file can talk to your Python server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock data (This would come from your LMSIntegration class)
@app.get("/api/courses")
def get_courses():
    return [
        {"title": "Python for Data Science", "instructor": "Dr. Smith", "progress": 70},
        {"title": "Web Development 101", "instructor": "Jane Doe", "progress": 45}
    ]

# To run this: pip install fastapi uvicorn
# Run with: uvicorn main:app --reload
