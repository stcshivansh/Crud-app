import React, { useEffect,useState } from 'react'
import { apiConnector } from '../apis/apiconnector'
import ProductApi from '../apis/apis'
import ProducsUpdateModal from '../modals/ProducsUpdateModal'
import toast from 'react-hot-toast'
const {CREATE_PRODUCT ,UPDATE_PRODUCT,DELETE_PRODUCT,GET_PRODUCT}=ProductApi
const Products = () => {
  const [product,setProducts]=useState([])
  const [modal,setModal]=useState(false)
  const [selectedProduct, setSelectedProduct] = useState({
    title:"",
    description:"",
    metafields:{
      type: "single_line_text_field",
      namespace: "custom",
      key:"Remark",
      value:""
    }
  });

  const[isUpdate,setUpdate]=useState(false)
  const fetchData = async(first)=>{
    console.log("api calling")
    let toastId
    if(first){
    toastId = toast.loading("Fetching data..")}
    const response = await apiConnector('GET',GET_PRODUCT);
    response.reverse()
    console.log(response)
    if(toastId)
    toast.dismiss(toastId)
    toast.success("Fetched successfully")
    setProducts(response)
  }
  useEffect(()=>{
    fetchData("hi")
  },[])

  const deleteHandler =async(id)=>{
    try {
      const toastId = toast.loading("Fetching data..")
      const response = await apiConnector('DELETE',DELETE_PRODUCT,{id});
      toast.dismiss(toastId)
      product.filter((ele)=>ele.id !==selectedProduct.id)
      toast.success("Deleted successfully")
      console.log(response)
    } catch (error) {
      console.log(error)
    }
  }

  const editHandler =async(id)=>{
    try {
        const res = product.filter((p) => p.id === id);
        setSelectedProduct(res[0])
        console.log("res is ",res)
        setModal(true)
        setUpdate(true)
      // const response = await apiConnector('PATCH',UPDATE_PRODUCT,{...selectedProduct});
      // console.log(response)
      // fetchData()
    } catch (error) {
      console.log(error)
    }
  }

  const addHandler =async()=>{
    try {
      const toastId = toast.loading("Adding data..")
      console.log(selectedProduct)
      const response = await apiConnector('POST',CREATE_PRODUCT,{...selectedProduct});
      toast.dismiss(toastId)
      toast.success("Added successfully")
      console.log(response)
      setModal(false)
      fetchData()
    } catch (error) {
      console.log(error)
    }
  }


  if(product.length==0){
    return <div className=' text-center'>
      Fetching products...
    </div>
  }
  console.log(product)

  return (
    <div className=' w-full'>
      <h2 className=' text-3xl text-center font-bold'>Products</h2>
      <button className=' mx-auto' onClick={()=>setModal(true)}>Add Product</button>
      <table className=' w-full mx-auto'>
        <thead >
          <tr>
            <th>Sr no</th>
            <th>title</th>
            <th>Description</th>
            <th>Variants</th>
            <th>Metafields</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
         {
          product.map((p,index)=>(
            <tr>
              <td>{index+1}</td>
              <td>{p.title}</td>
              <td>{p.description}</td>
              <td>{
                p.variants.map((variant)=>(
                  <div className=' border border-white'>
                  <span className=' block m-1.5'>SKU - {variant.sku|| "No sku found"} {
                    variant.sku&&<button>Edit</button>
                  }
                  </span>
                   {variant.selectedOptions.map((option, index) => (
                    <span key={index} className="block ml-4">
                      Variant - {option.name}: {option.value}
                    </span>
                  ))}
                  </div>
                ))
              }</td>
              <td>
               {
                p.metafields  ?
                  <span className=' block'>{p?.metafields?.key} -{p?.metafields?.value}</span>:<span>Empty</span>
               }
                  
                
              </td>
              <td>
                <button onClick={()=>editHandler(p.id)}>
                  Edit
                </button>
                <button onClick={()=>deleteHandler(p.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))
         }
        </tbody>
      </table>
      {modal && <ProducsUpdateModal 
        setModal={setModal}
        setSelectedProduct={setSelectedProduct}
        selectedProduct={selectedProduct}
        addHandler={addHandler}
        isUpdate={isUpdate}
        setUpdate={setUpdate}
        fetchData={fetchData}
        product={product}
      />}
    </div>
  )
}

export default Products