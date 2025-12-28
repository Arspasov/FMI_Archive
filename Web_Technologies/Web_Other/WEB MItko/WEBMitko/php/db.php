<?php
    class Database {
        private $connection;
        private $insertProduct;
        private $productWithId;
        private $updateProduct;

        public function __construct()
        {
            $config = parse_ini_file('config.ini', true);
            $type = $config['db']['type'];
            $host = $config['db']['host'];
            $name = $config['db']['name'];
            $user = $config['db']['user'];
            $password = $config['db']['password'];

            $this->init($type, $host, $name, $user, $password);
        }

        private function init($type, $host, $name, $user, $password) {
            try {
                $this->connection = new PDO("$type:host=$host;dbname=$name", $user, $password, array(PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8"));

                $this->prepareStatements();
            } catch(PDOException $e) {
                echo "Connection failed" . $e->getMessage();
            }
        }

        private function prepareStatements() {
            $sql = "INSERT INTO products (productId, name, quantity) VALUES (:productId, :name, :quantity)";
            $this->insertProduct = $this->connection->prepare($sql);

            $sql = "SELECT * FROM products WHERE productId = :productId";
            $this->productWithId = $this->connection->prepare($sql);

            $sql = "UPDATE products SET quantity = :quantity WHERE productId = :productId";
            $this->updateProduct = $this->connection->prepare($sql);
        }

        public function addProduct($data) {
            try {
                $this->insertProduct->execute($data);
                return ["success" => true];
            } catch(PDOException $e) {
                echo "Connection failed" . $e->getMessage(); 
                return ["success" => false];
            }
        }

        public function updateQuantity($productId, $quantity) {
            try {
                $this->updateProduct->execute(["productId" => $productId, "quantity" => $quantity]);
                return ["success" => true];
            } catch(PDOException $e) {
                echo "Connection failed" . $e->getMessage();
                return ["success" => false];
            }
        }

        public function findProductById($productId) {
            try {
                $this->productWithId->execute(["productId" => $productId]);
                return ["success" => true, "product" => $this->productWithId->fetchAll(PDO::FETCH_ASSOC)];
            } catch (PDOException $e) {
                return ["success" => false];
            }
        }

        function __destruct()
        {
            $this->connection = null;
        }
    }
?>