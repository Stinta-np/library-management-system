# from rest_framework import viewsets
# from .models import Borrow
# from .serializers import BorrowSerializer
# from rest_framework.permissions import IsAuthenticated

# class BorrowViewSet(viewsets.ModelViewSet):
#     queryset = Borrow.objects.all()
#     serializer_class = BorrowSerializer
#     permission_classes = [IsAuthenticated]


from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def borrow_book(request, id):
    # your logic here
    return Response({"message": "Borrowed"})