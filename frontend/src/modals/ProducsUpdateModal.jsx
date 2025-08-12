import React, { useRef } from 'react'
import { useState } from 'react'
import ConfirmationModal from './ConfirmationModal'
import ProductApi from '../apis/apis'
import toast from 'react-hot-toast'
import { apiConnector } from '../apis/apiconnector'
import { ImCross } from "react-icons/im";
const {DELETE_META,UPDATE_META,UPDATE_PRODUCT}=ProductApi
const ProducsUpdateModal = ({setModal,selectedProduct,setSelectedProduct,addHandler,isUpdate,setUpdate,fetchData,product}) => {
  const[confirm,setConfirm]=useState(false)

  const colourScheme =" text-amber-300"
  console.log(selectedProduct)
    const changeHandler = (e) => {
    const { name, value } = e.target;
    if (name === 'Remark') {
      setSelectedProduct(prev => ({
        ...prev,
        metafields: {
          ...prev.metafields,
            value: value
        }
      }));
    } else {
      setSelectedProduct(prev => ({
        ...prev,
        [name]: value
      }));
    }
  }
    const checkValidation =( )=>{
      try {
        if(selectedProduct.title==''){
          toast.error("Enter title")
          return
        }
        else setConfirm(true)
      } catch (error) {
        console.log(error)
      }
    }
    const updateMetaField = async()=>{
      try {
            const toastId = toast.loading("Updating data..")
            const response1 = await apiConnector('PATCH',UPDATE_PRODUCT,{
              id: selectedProduct.id,
              title: selectedProduct.title,
              description: selectedProduct.description,
              
            });
            const response = await apiConnector('PATCH',UPDATE_META,{
              id: selectedProduct.id,
              namespace: selectedProduct.metafields.namespace,
              key: selectedProduct.metafields.key,
              value: selectedProduct.metafields.value,
              type: selectedProduct.metafields.type
            });
            toast.dismiss(toastId)
            
            toast.success("updated successfully")
            // console.log(response1)
            } catch (error) {
            console.log(error)
            }
            finally{

              setUpdate(false)
              setConfirm(false)
              setModal(false)
              fetchData()
              setSelectedProduct({
                title:"",
                description:"",
                metafields:{
                  type: "single_line_text_field",
                  namespace: "custom",
                  key:"Remark",
                  value:""
                }
              })
            }
    }
    // console.log("global meta ids",ids.current)
  return (
    <div style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "100vw",
        height: "100vh",
        display: "flex",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
      }}>

      <div style={{
          backgroundColor: "black",
          padding: "2rem",
          marginTop:"1rem",
          borderRadius: "10px",
          height: "fit-content",
          width:"500px"
          
      }} className=' flex justify-between items-center' >
        <div className='relative flex flex-col gap-5 w-full'>
          <ImCross className=' absolute right-0 top-[-9px] cursor-pointer'  onClick={()=>{setModal(false); setUpdate(false)}}/>
          <label htmlFor='title'>Title</label>
          <input id='title' name='title' value={selectedProduct.title } className=' p-1' onChange={changeHandler}/>
          <label htmlFor='description'>Description</label>
          <textarea className='border border-white rounded-md p-1.5'
          rows={10} id='description' name='description' value={selectedProduct.description} onChange={changeHandler}/>
            <label htmlFor='Remark'>Remarks</label>
            <input id='Remark' name='Remark' value={selectedProduct?.metafields?.value || ""} onChange={changeHandler}/>
          <button className=' rounded-md w-fit' onClick={()=>{
            checkValidation()
            
          }}>{isUpdate ?"Update Product" : "Add Product"}</button>


          {/* metafields key value storage */}
        </div>
        {/* <div className=' w-1/3 flex flex-col gap-3'>
          <span className=' text-2xl'>Title : </span><span>{selectedProduct?.title || "Enter Title"}</span>
          <span className=' text-2xl'>Description : </span><span>{selectedProduct?.description|| "Enter Description"}</span>
          {
            
              <div className='flex'>
                <div>
                  <span className=' text-2xl'>Remarks : </span><br></br><span>{selectedProduct?.metafields?.value || "Enter remarks"}</span>
                </div>
              </div>
            
          }
          
        </div> */}

      </div>
      {confirm&&<ConfirmationModal setConfirm={setConfirm} addHandler={addHandler} updateMetaField={updateMetaField} isUpdate={isUpdate}/>}
    </div>
  )
}

export default ProducsUpdateModal