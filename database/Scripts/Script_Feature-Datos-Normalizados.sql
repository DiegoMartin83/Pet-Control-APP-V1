CREATE TABLE paises (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  codigo_iso VARCHAR(5) UNIQUE,
  prefijo_telefono VARCHAR(10)
);

CREATE TABLE provincias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  codigo_iso VARCHAR(10),
  pais_id INT,
  FOREIGN KEY (pais_id) REFERENCES paises(id)
);

CREATE TABLE localidades (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  codigo_postal VARCHAR(10),
  provincia_id INT,
  FOREIGN KEY (provincia_id) REFERENCES provincias(id)
);

CREATE TABLE barrios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  localidad_id INT,
  FOREIGN KEY (localidad_id) REFERENCES localidades(id)
);

CREATE TABLE codigos_telefono (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pais VARCHAR(100),
  codigo_pais VARCHAR(10),
  provincia_id INT,
  localidad_id INT,
  FOREIGN KEY (provincia_id) REFERENCES provincias(id),
  FOREIGN KEY (localidad_id) REFERENCES localidades(id)
);
