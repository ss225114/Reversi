

const Draw = () => {
  return (
    <dialog
      open
      className="inset-0 h-screen w-screen flex items-center justify-center bg-black bg-opacity-50"
    >
      <div className="bg-gray-600 p-5 flex flex-col justify-center items-center">
        <p className="mt-2 text-white text-2xl">It&apos;s a Draw!</p>
        <button
          className="mt-4 px-4 py-2 bg-green-700 text-white rounded text-2xl"
          onClick={() => window.location.reload()}
        >
          Play Again
        </button>
      </div>
    </dialog>
  )
}

export default Draw