import os
import cloudinary.uploader
from cloudinary_storage.storage import MediaCloudinaryStorage


class AutoTypeMediaCloudinaryStorage(MediaCloudinaryStorage):
    """
    Storage backend that automatically picks the correct Cloudinary
    resource_type based on the file extension.
    
    - Images (jpg, png, etc.) → resource_type='image'
    - PDFs → resource_type='image' (Cloudinary default)
    - Everything else (xlsx, csv, sql, docx, zip, etc.) → resource_type='raw'
    """

    IMAGE_EXTS = {
        'jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp',
        'tiff', 'ico', 'avif', 'heic', 'pdf'
    }

    def _get_resource_type(self, name: str) -> str:
        ext = name.lower().split('.')[-1] if '.' in name else ''
        return 'image' if ext in self.IMAGE_EXTS else 'raw'

    def _upload(self, name, content):
        resource_type = self._get_resource_type(name)
        return cloudinary.uploader.upload(
            content,
            public_id=os.path.splitext(name)[0],
            resource_type=resource_type,
            overwrite=True,
            invalidate=True,
        )
