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
    metafields:[]
  });
  const[isUpdate,setUpdate]=useState(false)
  const fetchData = async()=>{
    console.log("api calling")
    const toastId = toast.loading("Fetching data..")
    const response = await apiConnector('GET',GET_PRODUCT);
    response.reverse()
    console.log(response)
    toast.dismiss(toastId)
    toast.success("Fetched successfully")
    setProducts(response)
  }
  useEffect(()=>{
    fetchData()
  },[])

  const deleteHandler =async(id)=>{
    try {
      const toastId = toast.loading("Fetching data..")
      const response = await apiConnector('DELETE',DELETE_PRODUCT,{id});
      toast.dismiss(toastId)
      toast.success("Deleted successfully")
      console.log(response)
      fetchData()
    } catch (error) {
      console.log(error)
    }
  }

  const editHandler =async(id)=>{
    try {
        const res = product.filter((p) => p.id === id);
        setSelectedProduct(res[0])
        console.log(res)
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

  const checkhandler = async()=>{
    const toastID = toast.loading("loading beta ji")
    setTimeout(() => {
      toast.dismiss(toastID)
      toast.success("done")
    }, 2000);
  }

  // console.log("rendering")
  if(product.length==0){
    return <div className=' text-center'>
      Fetching products...
    </div>
  }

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
                { p.metafields.length!=0 ?
                  p.metafields.map((meta)=>(
                    <span className=' block'>{meta.key} -{meta.value}</span>
                  )): <span>No metafield found</span>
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
      />}
    </div>
  )
}

export default Products