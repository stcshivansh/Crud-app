import React from 'react'

const ConfirmationModal = ({setConfirm,addHandler,updateMetaField,isUpdate}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-blue-300 w-2/5 h-2/5 rounded-lg flex justify-center items-center gap-8">
        <h2>Are you sure</h2>
        <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={isUpdate? updateMetaField:addHandler}>Yes</button>
        <button className="px-4 py-2 bg-red-600 text-white rounded" onClick={()=>setConfirm(false)}>No</button>
      </div>
    </div>
  )
}

export default ConfirmationModal
