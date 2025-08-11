import { apiConnector } from "./axios.js";
import { getATfromDB } from "../utils/getATfromDb.js";

const fetchProducts = async ()=>{
  try {
      const AT = await getATfromDB(process.env.SHOP)
      const headers = {
          "X-Shopify-Access-Token": AT ,
          "Content-Type": "application/json",
      };
    const query = `
      query ShopName {
        products(first: 170) {
          edges {
            node {
              id
              title
              description
              variants(first: 5) {
                edges {
                  node {
                    id
                    sku
                    selectedOptions {
                      name
                      value
                    }
                  }
                }
              }
              metafields(namespace:"custom",first:3){
                edges {
                  node {
                    key
                    value
                    type
                    namespace
                  }
                }
              }
            }
          }
        }
      }
    `;
    // const client = new shopify.api.clients.Graphql({ session });
    // console.log(client)
    // const countData = await client.request(query);
    const countData = await apiConnector('POST',{query},headers)

    console.log("count data is ",countData)
    const filteredData = countData.data.products.edges.filter(
      (product) => product.node.description !== ""
    );
    const finalData = filteredData.map((product)=>{
      return {
        id:product.node.id,
        title:product.node.title,
        description:product.node.description,
        variants:product.node.variants.edges.map((variant)=>{
          return{
            id:variant.node.id,
            sku:variant.node.sku,
            selectedOptions:variant.node.selectedOptions
          }
        }),
        metafields:product.node.metafields.edges.map((meta)=>meta.node
        )
      }}
    )
    return finalData;
    // return filteredData;
    } catch (error) {
        console.error("GraphQL error in service", error);
        throw error;
    }
}
const createProducts = async (title,description,variants,options,metafields)=>{
    try {
      const AT = await getATfromDB(process.env.SHOP)
      const headers = {
          "X-Shopify-Access-Token": AT ,
          "Content-Type": "application/json",
      };
    const query = `
      mutation productCreate($input:ProductInput!){
        productCreate(input:$input){
          product{
            id
            title
            description
          }
          userErrors {
            field
            message
          }
        }
      }
    `
    const variables = {
      input: {
        title,descriptionHtml:`<strong>${description}</strong>`,metafields
      }
    };
    // const client = new shopify.api.clients.Graphql({ session });
    // const response = await client.request(query, {variables});
    const response = await apiConnector('POST',{query,variables},headers)
    return response;
    } catch (error) {
        console.error("GraphQL error in service", error);
        throw error;
    }
}
const deleteProduct = async(id)=>{
    try {
      const AT = await getATfromDB(process.env.SHOP)
      const headers = {
          "X-Shopify-Access-Token": AT ,
          "Content-Type": "application/json",
      };
        const query = `
        mutation productDelete($input:ProductDeleteInput!){
            productDelete(input:$input){
            deletedProductId
            userErrors {
                field
                message
            }
            }
        }
        `
        const variables = {
        input: {
            id
        }
        };
        // const client = new shopify.api.clients.Graphql({ session });
        // const response = await client.request(query, {variables});
        const response = await apiConnector('POST',{query,variables},headers)
        return response;
    } catch (error) {
        console.error("GraphQL error in service", error);
        throw error;
    }
}
const updateProduct = async(id,title,description)=>{
    try {
      const AT = await getATfromDB(process.env.SHOP)
      const headers = {
          "X-Shopify-Access-Token": AT ,
          "Content-Type": "application/json",
      };
        const query = `
      mutation productUpdate($input:ProductInput!){
        productUpdate(input:$input){
          product {
            id
          }
          userErrors {
            field
            message
          }
        }
      }
    `
    const variables = {
      input:{
        id,title,descriptionHtml:description
      }
    };
    // const client = new shopify.api.clients.Graphql({ session });
    // const response = await client.request(query, {variables});
    const response = await apiConnector('POST',{query,variables},headers)
    return response;

    } catch (error) {
        console.error("GraphQL error in service", error);
        throw error;
    }
}
const deleteMetafield = async(id, namespace, key )=>{
  try {
     const AT = await getATfromDB(process.env.SHOP)
      const headers = {
          "X-Shopify-Access-Token": AT ,
          "Content-Type": "application/json",
      };
     const productGID = id.startsWith("gid://")
            ? id
            : `gid://shopify/Product/${id}`;
    const query = `
              mutation MetafieldsDelete($metafields: [MetafieldIdentifierInput!]!) {
            metafieldsDelete(metafields: $metafields) {
              deletedMetafields {
                key
                namespace
                ownerId
              }
              userErrors {
                field
                message
              }
            }
          }
        `
        const variables = {
            metafields: {
                ownerId: productGID,
                key,
                namespace
            }
        }
        console.log("yaha pr ftra")
        const response = await apiConnector('POST',{query,variables},headers)
        return response
  } catch (error) {
        console.error("GraphQL error in service", error);
        throw error;
  }
}
const updateMetafield = async (id, namespace, key, value, type) => {
  try {
    const AT = await getATfromDB(process.env.SHOP);

    const headers = {
      "X-Shopify-Access-Token": AT,
      "Content-Type": "application/json",
    };

    const productGID = id.startsWith("gid://")
      ? id
      : `gid://shopify/Product/${id}`;

    const query = `
      mutation MetafieldsSet($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields {
            id
            namespace
            key
            value
            type
          }
          userErrors {
            field
            message
          }
        }
      }
    `;

    const variables = {
      metafields:
        [{
          ownerId: productGID,
          namespace,
          key,
          value,
          type,
        }]
    };

    const response = await apiConnector(
      "POST",{ query, variables },headers
    );

    return response;
  } catch (error) {
    console.error("GraphQL error in updateMetafield service", error);
    throw error;
  }
};

const updateSku = async(productId, variants)=>{
  try {
    const AT = await getATfromDB(process.env.SHOP);
    const headers = {
      "X-Shopify-Access-Token": AT,
      "Content-Type": "application/json",
    };

    const query = `mutation productVariantsBulkUpdate($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
      productVariantsBulkUpdate(productId: $productId, variants: $variants) {
        product {
            id
            title
            variants(first: 10) {
              edges {
                node {
                  id
                  sku
                }
              }
            }
          }
          userErrors {
            field
            message
          }
        }
      }
    }`
    const variables = {
      productId,variants
    }
    const response = await apiConnector(
      "POST",{ query, variables },headers
    );
    } catch (error) {
      console.error("GraphQL error in updateMetafield service", error);
      throw error;
  }
}
export {updateProduct, fetchProducts,createProducts,deleteProduct,deleteMetafield,updateMetafield,updateSku };