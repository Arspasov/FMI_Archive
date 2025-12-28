<?php

    require_once 'db.php';
    header('Content-Type: application/json');

    class Shop {
        private $productId;
        private $name;
        private $quantity;

        private $db;

        public function __construct()
        {
            $this->db = new Database();
        }

        public function setProductId($productId) {
            $this->productId = $productId;
        }

        public function setName($name) {
            $this->name = $name;
        }

        public function setQuantity($quantity) {
            $this->quantity = $quantity;
        }

        public function getProductId() {
            return $this->productId;
        }

        public function getName() {
            return $this->name;
        }

        public function getQuantity() {
            return $this->quantity;
        }

        public function findIfProductWithIdExists($productId) {
            $foundProduct = $this->db->findProductById($productId);
            if ($foundProduct["success"]) {
                return true;
            }
            else {
                return false;
            }
        }

        public function addProduct($productId, $name, $quantity) {
            if ($this->findIfProductWithIdExists($productId)) {
                $product = $this->db->findProductById($productId);

                if ($quantity <= 0) {
                    return ["error" => "The quantity must be positive! There is no point adding negative or zero quantity."];
                }
                if ($product["product"][0]["name"] === $name) {
                    $this->db->updateQuantity($productId, $quantity + $product["product"][0]["quantity"]);
                }
                else {
                    return ["error" => "Product with the same id already exists!"];
                }
            } else {
                if ($quantity <= 0) {
                    return ["error" => "The quantity must be positive! There is no point adding negative or zero products."];
                }
                $data = [
                    "productId" => $productId,
                    "name" => $name,
                    "quantity" => $quantity
                ];
                $query = $this->db->addProduct($data);
            }
        }

        public function buyProduct($productId, $quantity) {
            if ($this->findIfProductWithIdExists($productId)) {
                if ($quantity <= 0) {
                    return ["error" => "The quantity must be positive! There is no point buying negative or zero products!"];
                }

                $currentQuantity = $this->db->findProductById($productId)["product"][0]["quantity"];

                $finalQuantity = (int)$currentQuantity - (int)$quantity;

                if ($finalQuantity < 0) {
                    return ["error" => "There aren't enough products!"];
                }

                $query = $this->db->updateQuantity($productId, $finalQuantity);
            }
            else {
                return ["error" => "Product with this Id does not exist!"];
            }
        }
    } 

    $shop = new Shop();
    
    $shop->buyProduct("2", 5);
    //$shop->buyProduct("1", 5);
?>