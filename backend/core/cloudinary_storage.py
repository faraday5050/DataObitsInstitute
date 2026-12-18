from cloudinary_storage.storage import MediaCloudinaryStorage

class AutoTypeMediaCloudinaryStorage(MediaCloudinaryStorage):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.resource_type = 'auto'
