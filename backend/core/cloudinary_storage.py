from cloudinary_storage.storage import MediaCloudinaryStorage
import cloudinary.uploader


class AutoTypeMediaCloudinaryStorage(MediaCloudinaryStorage):
    def _upload(self, name, content, resource_type='auto'):
        return cloudinary.uploader.upload(
            content,
            public_id=name,
            resource_type='auto',  # Let Cloudinary detect image / video / raw
            overwrite=True,
            invalidate=True,
        )
