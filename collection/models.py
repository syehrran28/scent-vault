
from django.db import models


class Perfume(models.Model):

    name = models.CharField(max_length=200)
    brand = models.CharField(max_length=100)

    size_ml = models.PositiveIntegerField()

    concentration = models.CharField(max_length=50)

    image = models.ImageField(
        upload_to='perfumes/',
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)


    def __str__(self):
        return f"{self.brand} - {self.name}"


class Bottle(models.Model):

    perfume = models.ForeignKey(
        Perfume,
        on_delete=models.CASCADE,
        related_name='bottles'
    )

    purchase_price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    remaining_ml = models.DecimalField(
        max_digits=6,
        decimal_places=2
    )

    purchase_date = models.DateField(
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)


    def __str__(self):
        return f"{self.perfume.name} - Bottle"
