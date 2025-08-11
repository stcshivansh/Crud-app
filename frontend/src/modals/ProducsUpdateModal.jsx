import React, { useRef } from 'react'
import { useState } from 'react'
import ConfirmationModal from './ConfirmationModal'
import ProductApi from '../apis/apis'
import toast from 'react-hot-toast'
import { apiConnector } from '../apis/apiconnector'
const {DELETE_META,UPDATE_META}=ProductApi
const ProducsUpdateModal = ({setModal,selectedProduct,setSelectedProduct,addHandler,isUpdate,setUpdate}) => {
  const[confirm,setConfirm]=useState(false)
  const ids = useRef(null)
  const metafieldTypes = [
    "single_line_text_field",
    "multi_line_text_field",
    "number_integer",
    "number_decimal",
    "date",
    "file_reference",
    "boolean"
  ];
  
  const [meta,setMeta]=useState({
      type: "",
      namespace: "custom",
      key:"",
      value:""
  })

  const changeHandler = (e)=>{
    const { name, value } = e.target;
    console.log("value id",value)
    // Handle metafields key/value updates
    if(name=="metafieldskey"){
      setMeta((prev)=>({
        ...prev,key:value
      }))
      // setSelectedProduct((prev)=>({...prev,
      //   metafields:[{
      //     ...prev.metafields[0],key:value
      //   }]
      // }))
    }
    else if(name=="metafieldsvalue"){
      setMeta((prev)=>({
        ...prev,value:value
      }))
      }
      else if (name === "type") {
        setMeta((prev) => ({ ...prev, type: value }));
      } 
      else setSelectedProduct((prev)=>({...prev,[e.target.name]:e.target.value}))
    }
    const metaHandler = ()=>{
      if(meta.key ==''||meta.value=='')return
      const id = ids.current
      console.log(ids)
      if(isUpdate){
          updateMetaField()
          // setSelectedProduct((prev) => ({
          //   ...prev,
          //   metafields: prev.metafields.map((item, index) =>
          //     index === id ? meta : item
          //   ),
          // }));
      }
      else
        setSelectedProduct((prev)=>({...prev,
        metafields:
          [...prev.metafields, meta]
      }))
      setMeta({
        type: "single_line_text_field",
        namespace: "custom",
        key: "",
        value: ""
      });
    }
    const filterHandler = async (id)=>{
      const obj = selectedProduct.metafields[id]
      setSelectedProduct((prev) => ({
          ...prev,
          metafields: prev.metafields.filter((_, index) => index !== id)
        }));
        try {
            const toastId = toast.loading("Fetching data..")
            const response = await apiConnector('PATCH',DELETE_META,{
                id: selectedProduct.id,
                key: obj.key,
                namespace :obj.namespace
            });
            toast.dismiss(toastId)
            toast.success("Deleted successfully")
            console.log(response)
            fetchData()
            } catch (error) {
            console.log(error)
            }
    }
    const editHandler = (index)=>{
      const metaItem = selectedProduct.metafields[index]
      setUpdate(true)
      setMeta(metaItem)
      ids.current=index
    }
    const updateMetaField = async()=>{
      try {
            const toastId = toast.loading("Fetching data..")
            console.log("meta is ",meta)
            // console.log(ids.current)
            const response = await apiConnector('PATCH',UPDATE_META,{
              id: selectedProduct.id,
              namespace: meta.namespace,
              key: meta.key,
              value: meta.value,
              type: meta.type
            });
            toast.dismiss(toastId)
            toast.success("updated successfully")
            console.log(response)
            fetchData()
            } catch (error) {
            console.log(error)
            }
    }
    // console.log("global meta ids",ids.current)
  return (
    <div style={{position:"fixed" ,top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        }}>
      <div style={{
          backgroundColor: "black",
          padding: "2rem",
          marginTop:"1rem",
          borderRadius: "10px",
          height: "fit-content",
          
      }} className=' w-1/2 flex justify-between' >
        <div className=' flex flex-col gap-5 w-1/2'>
          <button className=' relative ' onClick={()=>setModal(false)}>close  modal</button>
          
          <label htmlFor='title'>Title</label>
          <input id='title' name='title' value={selectedProduct.title} onChange={changeHandler}/>
          <label htmlFor='description'>Description</label>
          <input id='description' name='description' value={selectedProduct.description} onChange={changeHandler}/>
          {/* har variant ke lie sku or options honge */}
          <div className='  flex flex-col gap-1.5'>
            <label >Metafield Type:</label>
            <select name="type" value={meta.type} onChange={changeHandler}>
              {metafieldTypes.map((t) => (
                <option key={t} value={t} className=' text-black'>
                  {t}
                </option>
              ))}
            </select>


            <label htmlFor='metafieldskey' className=''>Metafield Key</label>
            <input id='metafieldskey' name='metafieldskey' value={meta.key || ""} onChange={changeHandler}  />
            <br></br>
            <label htmlFor='metafieldsvalue'>Metafield Value</label>
            <input id='metafieldsvalue' name='metafieldsvalue' value={meta.value || ""} onChange={changeHandler}/>

          </div>
          <button onClick={()=>metaHandler()}>{isUpdate ?"Update Metafield" : "Add Metafield" }</button>
          <button onClick={()=>setConfirm(true)}>{isUpdate ?"Update Product" : "Add Product"}</button>


          {/* metafields key value storage */}
        </div>
        <div className=' w-1/3 flex flex-col gap-3'>
          <span>Title : {selectedProduct.title || "null"}</span>
          <span>Description : {selectedProduct.description|| "null"}</span>
          {
            selectedProduct && selectedProduct.metafields.map((prod,index)=>(
              <div className='flex'>
                <div>
                  <span>Metafield key : {prod.key}</span>
                  <br/>
                  <span>Metafield value : {prod.value}</span>
                </div>
                <button className=' rounded-md h-10' onClick={()=>editHandler(index)}>edit</button>
                <button className=' rounded-md h-10' onClick={()=>filterHandler(index)}>X</button>
              </div>
            ))
          }
          
        </div>

      </div>
      {confirm&&<ConfirmationModal setConfirm={setConfirm} addHandler={addHandler} updateMetaField={updateMetaField} isUpdate={isUpdate}/>}
    </div>
  )
}

export default ProducsUpdateModal