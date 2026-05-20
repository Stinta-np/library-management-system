from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import borrow_book

urlpatterns = [
    path("<int:id>/", borrow_book),
]