import React, { useState } from 'react';
import { Upload, X, Video, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const UploadModal = ({ isOpen, onClose }) => {
  const [uploadType, setUploadType] = useState('video');
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file || !title) return;
    
    setIsUploading(true);
    
    // Mock upload process
    setTimeout(() => {
      setIsUploading(false);
      onClose();
      // Reset form
      setFile(null);
      setTitle('');
      setDescription('');
    }, 3000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Upload to YouTube</DialogTitle>
        </DialogHeader>

        <Tabs value={uploadType} onValueChange={setUploadType} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="video" className="flex items-center gap-2">
              <Video className="w-4 h-4" />
              Video
            </TabsTrigger>
            <TabsTrigger value="shorts" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Shorts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="video" className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              {file ? (
                <div className="space-y-2">
                  <Video className="w-12 h-12 mx-auto text-blue-600" />
                  <p className="text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-gray-500">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="w-12 h-12 mx-auto text-gray-400" />
                  <p className="text-lg font-medium">Upload a video</p>
                  <p className="text-sm text-gray-500">
                    Drag and drop or click to select
                  </p>
                </div>
              )}
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="hidden"
                id="video-upload"
              />
              <label
                htmlFor="video-upload"
                className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700"
              >
                Select Video
              </label>
            </div>
          </TabsContent>

          <TabsContent value="shorts" className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              {file ? (
                <div className="space-y-2">
                  <Zap className="w-12 h-12 mx-auto text-red-600" />
                  <p className="text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-gray-500">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <Zap className="w-12 h-12 mx-auto text-gray-400" />
                  <p className="text-lg font-medium">Upload a Short</p>
                  <p className="text-sm text-gray-500">
                    Vertical videos up to 60 seconds
                  </p>
                </div>
              )}
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="hidden"
                id="shorts-upload"
              />
              <label
                htmlFor="shorts-upload"
                className="inline-block mt-4 px-4 py-2 bg-red-600 text-white rounded-lg cursor-pointer hover:bg-red-700"
              >
                Select Short
              </label>
            </div>
          </TabsContent>
        </Tabs>

        {file && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Title *</label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Add a title that describes your video"
                maxLength={100}
              />
              <p className="text-xs text-gray-500 mt-1">{title.length}/100</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell viewers about your video"
                rows={4}
                maxLength={5000}
              />
              <p className="text-xs text-gray-500 mt-1">{description.length}/5000</p>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={handleUpload}
                disabled={!title || isUploading}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isUploading ? 'Uploading...' : 'Upload'}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default UploadModal;