const { readMetadata } = require('../../metadata/music-metadata-adapter');
class FileMetadataFactory {
    async create(path, options) {
        // Album artwork is indexed separately; the background track indexer never uses it.
        return readMetadata(path, { skipCovers: true, ...options });
    }
}
exports.FileMetadataFactory = FileMetadataFactory;
