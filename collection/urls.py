from django.urls import path
from . import views

urlpatterns = [
    path('', views.collection_view, name='collection'),
]