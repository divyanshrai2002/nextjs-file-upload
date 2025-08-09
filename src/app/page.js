'use client';

import { useEffect, useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/solid';

export default function Home() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(selected);
  };

  const handleRemove = () => {
    setFile(null);
    setPreview(null);
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    const data = await res.json();
    setMessage(data.message);
    setFile(null);
    setPreview(null);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-6">
        <h1 className="text-2xl font-semibold text-center mb-4">📤 Upload Image</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!preview && (
            <label
              htmlFor="fileInput"
              className="block cursor-pointer border-2 border-dashed border-blue-300 rounded-xl p-6 text-center text-blue-600 hover:bg-blue-50 transition"
            >
              <p className="text-sm">Click to upload an image</p>
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                onChange={handleChange}
                className="hidden"
              />
            </label>
          )}

          {mounted && preview && (
            <div className="relative group">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-auto rounded-lg border shadow-sm"
              />
              <button
                type="button"
                onClick={handleRemove}
                className="absolute top-2 right-2 bg-white text-gray-700 rounded-full p-1 shadow hover:bg-red-500 hover:text-white transition"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={!file}
            className={`w-full py-2 rounded-lg font-semibold transition ${
              file
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Upload Image
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-green-600 font-medium">{message}</p>
        )}
      </div>
    </main>
  );
}
