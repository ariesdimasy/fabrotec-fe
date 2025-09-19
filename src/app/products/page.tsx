"use client";
import { useState, useEffect } from "react";
import { getCategories, getProducts } from "@/actions/product.action";
import {
  Box,
  Button,
  Card,
  Flex,
  Heading,
  Image,
  NativeSelect,
  Text,
} from "@chakra-ui/react";
import { IProduct } from "@/interfaces/IProduct";
import { limitWords } from "@/libraries/word.library";

export default function Products() {
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getProductsAction = async () => {
      const products = await getProducts({ category: "" });
      setProducts([]);
      setProducts(products);
    };
    const getCategoriesAction = async () => {
      const categories = await getCategories();

      setCategories(categories);
    };
    getProductsAction();
    getCategoriesAction();
  }, []);

  useEffect(() => {
    const getProductsAction = async () => {
      const products = await getProducts({ category: category });
      setProducts([]);
      setProducts(products);
    };
    getProductsAction();
  }, [category, setCategory]);

  return (
    <Box h={"100vh"} w={"80%"} margin={"0 auto"} py={"10"}>
      <Heading as={"h1"} textAlign={"center"} my={5}>
        {" "}
        Products{" "}
      </Heading>
      <Flex dir="row" id="filter" my={10}>
        <Box w={"50%"}>
          <NativeSelect.Root>
            <NativeSelect.Field
              value={category}
              onChange={(e) => {
                setCategory(e.currentTarget.value);
              }}
            >
              <option value=""> -- Select Category -- </option>
              {categories.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Box>
        <Box w={"50%"}></Box>
      </Flex>
      <Flex dir="row" wrap={"wrap"} gap={"4"}>
        {products.length > 0 ? (
          products.map((item: IProduct, index) => {
            return (
              <Card.Root w={"23.5%"} key={index} maxW="sm" overflow="hidden">
                <Image
                  src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
                  alt={item.title}
                />
                <Card.Body gap="2">
                  <Card.Title>{item?.title}</Card.Title>
                  <Card.Description>
                    {limitWords(item.description, 5)}
                  </Card.Description>
                  <Text
                    textStyle="2xl"
                    fontWeight="medium"
                    letterSpacing="tight"
                    mt="2"
                  >
                    ${item?.price}
                  </Text>
                </Card.Body>
                <Card.Footer gap="2">
                  <Button variant="solid" asChild>
                    <a href={`products/${item.id}`}> Detail </a>
                  </Button>
                </Card.Footer>
              </Card.Root>
            );
          })
        ) : (
          <Text> Loading Products </Text>
        )}
      </Flex>
    </Box>
  );
}
