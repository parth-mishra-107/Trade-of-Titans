# Backend CORS patch

Add this near the top of `app/main.py` after creating the FastAPI app:

```python
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Trade of Titans")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Do not leave the original `app = FastAPI(...)` line duplicated; replace it with the version above.
