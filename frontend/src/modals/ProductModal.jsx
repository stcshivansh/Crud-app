import React, { useRef } from 'react'
import { useState } from 'react'
import ConfirmationModal from './ConfirmationModal'


const ProducsUpdateModal = ({setModal,selectedProduct,setSelectedProduct,addHandler}) => {
  const[confirm,setConfirm]=useState(false)
  const [meta,setMeta]=useState({
      type: "single_line_text_field",
      namespace: "custom"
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
      // setSelectedProduct((prev)=>({...prev,
      //   metafields:[{
      //     ...prev.metafields[0],value:value
      //   }]
      // }))
    }
    else setSelectedProduct((prev)=>({...prev,[e.target.name]:e.target.value}))
    }
    const metaHandler = ()=>{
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
      setSelectedProduct((prev) => ({
          ...prev,
          metafields: prev.metafields.filter((_, index) => index !== id)
        }));
        try {
            const toastId = toast.loading("Fetching data..")
            const response = await apiConnector('PATCH',DELETE_META,{
                metaId: id,
                id: selectedProduct.id
            });
            toast.dismiss(toastId)
            toast.success("Deleted successfully")
            console.log(response)
            fetchData()
            } catch (error) {
            console.log(error)
            }
    }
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
          
      }} className=' w-2/5 flex justify-between' >
        <div className=' flex flex-col gap-5 w-1/2'>
          <button className=' relative ' onClick={()=>setModal(false)}>close  modal</button>
          
          <label htmlFor='title'>Title</label>
          <input id='title' name='title' value={selectedProduct.title} onChange={changeHandler}/>
          <label htmlFor='description'>Description</label>
          <input id='description' name='description' value={selectedProduct.description} onChange={changeHandler}/>
          {/* har variant ke lie sku or options honge */}

          <h1>Metafield</h1>
          <label htmlFor='metafieldskey'>Key</label>
          <input id='metafieldskey' name='metafieldskey' value={meta.key || ""} onChange={changeHandler}/>
          <h1>Metafield Value</h1>
          <label htmlFor='metafieldsvalue'>Value</label>
          <input id='metafieldsvalue' name='metafieldsvalue' value={meta.value || ""} onChange={changeHandler}/>
          <button onClick={()=>metaHandler()}>Add Metafield</button>
          <button onClick={()=>setConfirm(true)}>Add product</button>


          {/* metafields key value storage */}
        </div>
        <div className=' w-1/3 flex flex-col gap-3'>
          <span>Title : {selectedProduct.title || "null"}</span>
          <span>Description : {selectedProduct.description|| "null"}</span>
          {
            selectedProduct.metafields.map((prod,index)=>(
              <div className='flex'>
                <div>
                  <span>Metafield key : {prod.key}</span>
                  <br/>
                  <span>Metafield value : {prod.value}</span>
                </div>
                <button className=' rounded-md h-10' onClick={()=>filterHandler(index)}>X</button>
              </div>
            ))
          }
          
        </div>

      </div>
      {confirm&&<ConfirmationModal setConfirm={setConfirm} addHandler={addHandler}/>}
    </div>
  )
}

export default ProducsUpdateModal