from django.db import models
from authors.models import Author

class Book(models.Model):

    title = models.CharField(max_length=200)
    isbn = models.CharField(max_length=50)

    author = models.ForeignKey(
        Author,
        on_delete=models.CASCADE
    )

    available = models.BooleanField(default=True)

    def __str__(self):
        return self.title