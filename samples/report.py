from dataclasses import dataclass
from pathlib import Path
import json

MAX_RETRIES = 3


@dataclass
class Student:
    name: str
    scores: list[int]
    active: bool = True

    def average(self) -> float:
        """Return 0 when there are no scores."""
        if not self.scores:
            return 0.0
        return sum(self.scores) / len(self.scores)


def load_students(path: Path) -> list[Student]:
    # Skip rows that are marked as inactive.
    rows = json.loads(path.read_text(encoding="utf-8"))
    return [Student(**row) for row in rows if row["active"]]


for student in load_students(Path("students.json")):
    if student.average() >= 75:
        print(f"{student.name}: {student.average():.1f}")
