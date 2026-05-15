from .models import Expense
from .serializers import ExpenseSerializer
from rest_framework import viewsets

class ExpenseViewSet(viewsets.ModelViewSet):
    queryset= Expense.objects.all().order_by('-date')
    serializer_class = ExpenseSerializer