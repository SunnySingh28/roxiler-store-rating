function Modal({ isOpen, title, children, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 relative">

        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-2xl font-bold text-gray-500 hover:text-red-600"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold mb-5">
          {title}
        </h2>

        {children}
      </div>
    </div>
  );
}

export default Modal;