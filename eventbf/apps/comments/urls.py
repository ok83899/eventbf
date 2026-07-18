from rest_framework.routers import DefaultRouter

from .views import CommentaireViewSet

router = DefaultRouter()
router.register(r'', CommentaireViewSet, basename='commentaire')

urlpatterns = router.urls
