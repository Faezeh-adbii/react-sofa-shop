//کوئری برای دسته بندی محصولات
const GET_CATEGORY_NAV = `
query {
    productCategories {
        name
        slug
        id
        imageCategory {
            url
        }
    }
}
`;
//کوئری برای سرچ
const SEARCH_PRODUCTS = `
query SearchProducts($searchTerm: String!) {
    products(
        where: {
            OR: [
                { name_contains: $searchTerm },
                { productCategory: { name_contains: $searchTerm } },
                { manufacturerCity_contains: $searchTerm }
            ]
        }) {
        id
        name
        productCategory {
            name
        }
        mainImage {
            url
            width
            height
        }
        slug
        manufacturerCity
    }
}
`;

//کوئری برای بخش تخفیف مبل
const GET_SPECIALOFFERS = `
query {
    products(where: { isAvailable: true, isSpecialOffer: true }, first: 6) {
        id
        mainImage {
            url
        }
        name
        slug
        price
        manufacturerCity
        discountPercent
    }
}
`;
//کوئری برای کل محصولات در اسلایدر
const GET_PRODUCTSSLIDER = `
query {
    products(where:  { isAvailable: true },   first: 6) {
        id
        mainImage {
            url
        }
        name
        slug
        price
        discountPercent
    }
}
`;
//کوئری برای کل محصولات  صفحه دسته بندی
const GET_PRODUCTS = `
query GetProducts( $where: ProductWhereInput, $orderBy:ProductOrderByInput){
  products(
    first: 100,
    orderBy: $orderBy,
    where:$where
  ) {
    id
    name
    price
    slug
    discountPercent
    manufacturerCity
    mainImage {
      url
    }
    productCategory {
      name
      slug
    }
  }
}
`
//  کوئری  برای صفحه جزئیات محصول
const GET_PRODUCTDETAIL = `
query GetProductDetail($slug: String!) {
  product(where: { slug: $slug }) {
    id
    name
    price
    discountPercent
    description {
      html
    }
    manufacturer
    manufacturerCity
    woodFrame
    stock
    isAvailable
    mainImage {
      url
    }
    gallery {
      url
    }
    productCategory {
      name
      slug
    }
  }
}
`;
// کوئری برای دریافت محصولات مشابه (همان دسته‌بندی)
const GET_RELATED_PRODUCTS = `
query GetRelatedProducts($category:String! , $currentSlug:String!) {
  products(
    orderBy: createdAt_DESC
    where: {isAvailable: true, productCategory: {slug: $category}, slug_not: $currentSlug}
  ) {
    name
    id
    price
    discountPercent
    mainImage {
      url
    }
    slug
  }
}
`;
export {
    GET_CATEGORY_NAV,
    SEARCH_PRODUCTS,
    GET_SPECIALOFFERS,
    GET_PRODUCTSSLIDER,
    GET_PRODUCTS,
    GET_PRODUCTDETAIL,
    GET_RELATED_PRODUCTS
};