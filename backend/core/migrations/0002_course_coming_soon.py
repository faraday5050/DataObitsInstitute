from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('core', '0001_initial'),
    ]

    operations = [
        migrations.AddField(
            model_name='course',
            name='coming_soon',
            field=models.BooleanField(
                default=False,
                help_text='Visible in catalogue but locked — student cannot open it yet',
            ),
        ),
    ]
