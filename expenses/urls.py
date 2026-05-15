from django.urls import path, include

urlpatterns = [
    path('api/expenses/', include('expenses.urls')),
]