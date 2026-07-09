-- Seed Data for Bookshelf API

-- Clear existing data 
TRUNCATE audit_events, inventory, books, authors, users RESTART IDENTITY CASCADE;

-- Insert 20 authors with genres
INSERT INTO authors (name, bio, genres) VALUES
('Frank Herbert', 'American science fiction author best known for Dune', '{"science fiction", "philosophy"}'),
('Ursula K. Le Guin', 'American author known for The Left Hand of Darkness', '{"science fiction", "fantasy", "literary fiction"}'),
('Isaac Asimov', 'American author and professor of biochemistry', '{"science fiction", "mystery", "popular science"}'),
('Philip K. Dick', 'American science fiction writer and novelist', '{"science fiction", "dystopian"}'),
('Octavia Butler', 'American science fiction author', '{"science fiction", "afrofuturism"}'),
('Arthur C. Clarke', 'British science fiction writer and futurist', '{"science fiction", "space opera"}'),
('Ray Bradbury', 'American author and screenwriter', '{"science fiction", "fantasy", "horror"}'),
('Kurt Vonnegut', 'American writer known for satirical novels', '{"science fiction", "satire", "literary fiction"}'),
('Margaret Atwood', 'Canadian poet and novelist', '{"speculative fiction", "literary fiction", "dystopian"}'),
('Neil Gaiman', 'English author of novels and comics', '{"fantasy", "horror", "mythology"}'),
('Terry Pratchett', 'English humorist and satirist', '{"fantasy", "satire", "comedy"}'),
('Toni Morrison', 'American novelist and essayist', '{"literary fiction", "historical fiction"}'),
('Gabriel Garcia Marquez', 'Colombian novelist and journalist', '{"magical realism", "literary fiction"}'),
('Haruki Murakami', 'Japanese writer and translator', '{"literary fiction", "magical realism", "surrealism"}'),
('Chimamanda Ngozi Adichie', 'Nigerian writer and public speaker', '{"literary fiction", "historical fiction"}'),
('N.K. Jemisin', 'American speculative fiction writer', '{"science fiction", "fantasy", "afrofuturism"}'),
('Liu Cixin', 'Chinese science fiction writer', '{"science fiction", "hard science fiction"}'),
('Kazuo Ishiguro', 'British novelist and screenwriter', '{"literary fiction", "speculative fiction"}'),
('Jorge Luis Borges', 'Argentine short-story writer and poet', '{"magical realism", "literary fiction", "philosophy"}'),
('Stanislaw Lem', 'Polish writer of science fiction', '{"science fiction", "philosophy", "satire"}');


-- Insert 50 books with metadata
INSERT INTO books (title, author_id, isbn, price, published_date, description, metadata) VALUES
('Dune', 1, '978-0441172719', 9.99, '1965-08-01', 'A science fiction masterpiece about the desert planet Arrakis', '{"edition": "mass market", "pages": 688, "tags": ["classic", "epic"]}'),
('Dune Messiah', 1, '978-0593098233', 8.99, '1969-10-01', 'The second novel in the Dune saga', '{"edition": "paperback", "pages": 336, "tags": ["sequel", "epic"]}'),
('Children of Dune', 1, '978-0593098240', 8.99, '1976-04-01', 'The third novel in the Dune saga', '{"edition": "paperback", "pages": 444, "tags": ["sequel"]}'),
('The Left Hand of Darkness', 2, '978-0441478125', 8.99, '1969-03-01', 'A groundbreaking exploration of gender and society', '{"edition": "paperback", "pages": 304, "tags": ["classic", "gender"]}'),
('The Dispossessed', 2, '978-0061054884', 10.99, '1974-05-01', 'An ambiguous utopia exploring anarchism', '{"edition": "paperback", "pages": 400, "tags": ["utopia", "political"]}'),
('A Wizard of Earthsea', 2, '978-0547722023', 7.99, '1968-11-01', 'The first book in the Earthsea cycle', '{"edition": "paperback", "pages": 183, "tags": ["fantasy", "coming-of-age"]}'),
('Foundation', 3, '978-0553293357', 7.99, '1951-06-01', 'The first novel in Asimovs Foundation series', '{"edition": "mass market", "pages": 244, "tags": ["classic", "series"]}'),
('I, Robot', 3, '978-0553294385', 7.99, '1950-12-02', 'A collection of robot short stories', '{"edition": "mass market", "pages": 224, "tags": ["classic", "robots"]}'),
('The Caves of Steel', 3, '978-0553293401', 7.99, '1954-02-01', 'A robot detective novel', '{"edition": "mass market", "pages": 206, "tags": ["mystery", "robots"]}'),
('Do Androids Dream of Electric Sheep?', 4, '978-0345404473', 8.99, '1968-03-01', 'The novel that inspired Blade Runner', '{"edition": "paperback", "pages": 240, "tags": ["classic", "dystopian"]}'),
('The Man in the High Castle', 4, '978-0547572482', 9.99, '1962-10-01', 'An alternate history novel', '{"edition": "paperback", "pages": 259, "tags": ["alternate history"]}'),
('Ubik', 4, '978-0547728247', 10.99, '1969-01-01', 'A mind-bending science fiction novel', '{"edition": "paperback", "pages": 224, "tags": ["surreal", "classic"]}'),
('Kindred', 5, '978-0807083697', 11.99, '1979-06-01', 'A novel about a modern Black woman transported to the antebellum South', '{"edition": "paperback", "pages": 264, "tags": ["time travel", "historical"]}'),
('Parable of the Sower', 5, '978-1538732182', 12.99, '1993-10-01', 'A dystopian novel about community building', '{"edition": "paperback", "pages": 345, "tags": ["dystopian", "survival"]}'),
('2001: A Space Odyssey', 6, '978-0451457998', 7.99, '1968-07-01', 'A journey to Jupiter and beyond', '{"edition": "mass market", "pages": 297, "tags": ["classic", "space"]}'),
('Rendezvous with Rama', 6, '978-0358380221', 9.99, '1973-06-01', 'First contact with an alien starship', '{"edition": "paperback", "pages": 243, "tags": ["first contact", "hard sci-fi"]}'),
('Fahrenheit 451', 7, '978-1451673319', 8.99, '1953-10-19', 'A novel about a future where books are banned', '{"edition": "paperback", "pages": 158, "tags": ["classic", "dystopian"]}'),
('The Martian Chronicles', 7, '978-1451678192', 8.99, '1950-05-01', 'Short stories about the colonization of Mars', '{"edition": "paperback", "pages": 222, "tags": ["classic", "mars"]}'),
('Slaughterhouse-Five', 8, '978-0385333849', 9.99, '1969-03-31', 'A satirical anti-war novel', '{"edition": "paperback", "pages": 275, "tags": ["classic", "war", "satire"]}'),
('Cats Cradle', 8, '978-0385333481', 9.99, '1963-01-01', 'A satirical novel about science and religion', '{"edition": "paperback", "pages": 287, "tags": ["satire", "science"]}'),
('The Handmaids Tale', 9, '978-0385490818', 10.99, '1985-09-01', 'A dystopian novel about a theocratic society', '{"edition": "paperback", "pages": 311, "tags": ["dystopian", "classic"]}'),
('Oryx and Crake', 9, '978-0385721677', 11.99, '2003-05-01', 'A speculative fiction novel about genetic engineering', '{"edition": "paperback", "pages": 374, "tags": ["speculative", "biotech"]}'),
('American Gods', 10, '978-0063081918', 12.99, '2001-06-19', 'A novel blending mythology and Americana', '{"edition": "paperback", "pages": 541, "tags": ["mythology", "fantasy"]}'),
('Neverwhere', 10, '978-0060557812', 10.99, '1996-09-16', 'An urban fantasy set in London Below', '{"edition": "paperback", "pages": 370, "tags": ["urban fantasy", "london"]}'),
('Good Omens', 10, '978-0060853983', 10.99, '1990-05-01', 'A comedic novel about the apocalypse co-written with Terry Pratchett', '{"edition": "paperback", "pages": 288, "tags": ["comedy", "apocalypse"]}'),
('Going Postal', 11, '978-0062334978', 9.99, '2004-09-25', 'A Discworld novel about the postal service', '{"edition": "paperback", "pages": 480, "tags": ["discworld", "comedy"]}'),
('Small Gods', 11, '978-0062237378', 9.99, '1992-06-01', 'A Discworld novel about religion and belief', '{"edition": "paperback", "pages": 389, "tags": ["discworld", "philosophy"]}'),
('Beloved', 12, '978-1400033416', 11.99, '1987-09-02', 'A novel about the legacy of slavery', '{"edition": "paperback", "pages": 324, "tags": ["classic", "historical"]}'),
('Song of Solomon', 12, '978-1400033423', 11.99, '1977-09-01', 'A novel about identity and heritage', '{"edition": "paperback", "pages": 337, "tags": ["literary", "identity"]}'),
('One Hundred Years of Solitude', 13, '978-0060883287', 12.99, '1967-06-05', 'A landmark of magical realism', '{"edition": "paperback", "pages": 417, "tags": ["classic", "magical realism"]}'),
('Love in the Time of Cholera', 13, '978-0307389732', 11.99, '1985-01-01', 'A love story spanning fifty years', '{"edition": "paperback", "pages": 368, "tags": ["romance", "literary"]}'),
('Norwegian Wood', 14, '978-0375704024', 10.99, '1987-09-04', 'A coming-of-age novel set in 1960s Japan', '{"edition": "paperback", "pages": 296, "tags": ["literary", "japan"]}'),
('Kafka on the Shore', 14, '978-1400079278', 11.99, '2002-09-12', 'A surreal novel with parallel storylines', '{"edition": "paperback", "pages": 467, "tags": ["surreal", "literary"]}'),
('1Q84', 14, '978-0307476463', 14.99, '2009-05-29', 'A sprawling novel set in an alternate 1984', '{"edition": "paperback", "pages": 1157, "tags": ["surreal", "epic"]}'),
('Americanah', 15, '978-0307455925', 11.99, '2013-05-14', 'A novel about race and identity across continents', '{"edition": "paperback", "pages": 477, "tags": ["literary", "identity"]}'),
('Half of a Yellow Sun', 15, '978-1400095209', 11.99, '2006-09-12', 'A novel set during the Nigerian Civil War', '{"edition": "paperback", "pages": 435, "tags": ["historical", "war"]}'),
('The Fifth Season', 16, '978-0316229296', 12.99, '2015-08-04', 'The first book of the Broken Earth trilogy', '{"edition": "paperback", "pages": 468, "tags": ["fantasy", "epic"]}'),
('The Obelisk Gate', 16, '978-0316229265', 12.99, '2016-08-16', 'The second book of the Broken Earth trilogy', '{"edition": "paperback", "pages": 410, "tags": ["fantasy", "sequel"]}'),
('The Three-Body Problem', 17, '978-0765382030', 11.99, '2008-01-01', 'A hard science fiction novel about first contact', '{"edition": "paperback", "pages": 399, "tags": ["hard sci-fi", "first contact"]}'),
('The Dark Forest', 17, '978-0765386694', 12.99, '2008-05-01', 'The sequel to The Three-Body Problem', '{"edition": "paperback", "pages": 512, "tags": ["hard sci-fi", "sequel"]}'),
('Never Let Me Go', 18, '978-1400078776', 10.99, '2005-04-05', 'A dystopian novel about identity and mortality', '{"edition": "paperback", "pages": 288, "tags": ["dystopian", "literary"]}'),
('The Remains of the Day', 18, '978-0679731726', 10.99, '1989-05-01', 'A novel about duty and regret in post-war England', '{"edition": "paperback", "pages": 245, "tags": ["literary", "classic"]}'),
('Ficciones', 19, '978-0802130303', 9.99, '1944-01-01', 'A collection of short stories blending fantasy and philosophy', '{"edition": "paperback", "pages": 174, "tags": ["short stories", "philosophy"]}'),
('Labyrinths', 19, '978-0811216999', 12.99, '1962-01-01', 'Selected stories and essays', '{"edition": "paperback", "pages": 256, "tags": ["short stories", "classic"]}'),
('Solaris', 20, '978-0156027601', 9.99, '1961-01-01', 'A novel about the limits of human understanding', '{"edition": "paperback", "pages": 204, "tags": ["classic", "philosophy"]}'),
('The Cyberiad', 20, '978-0156027809', 10.99, '1965-01-01', 'A collection of humorous science fiction stories', '{"edition": "paperback", "pages": 295, "tags": ["humor", "robots"]}'),
('His Dark Materials: The Golden Compass', 10, '978-0440418320', 8.99, '1995-07-01', 'A fantasy novel set in a parallel universe', '{"edition": "paperback", "pages": 399, "tags": ["fantasy", "young adult"]}'),
('The Sirens of Titan', 8, '978-0385333498', 9.99, '1959-01-01', 'A satirical science fiction novel', '{"edition": "paperback", "pages": 326, "tags": ["satire", "space"]}'),
('Childhood''s End', 6, '978-0345444059', 7.99, '1953-08-01', 'A novel about alien first contact', '{"edition": "mass market", "pages": 224, "tags": ["classic", "first contact"]}'),
('Dawn', 5, '978-1538753712', 11.99, '1987-01-01', 'The first book of the Lilith''s Brood trilogy', '{"edition": "paperback", "pages": 248, "tags": ["first contact", "survival"]}');

-- Insert inventory records for most books
INSERT INTO inventory (book_id, quantity, warehouse_location) VALUES
(1, 25, 'Austin-A1'), (2, 15, 'Austin-A1'), (3, 12, 'Austin-A2'),
(4, 18, 'Austin-B1'), (5, 8, 'Austin-B1'), (6, 22, 'Austin-B2'),
(7, 30, 'Dallas-A1'), (8, 20, 'Dallas-A1'), (9, 14, 'Dallas-A2'),
(10, 16, 'Dallas-B1'), (11, 9, 'Dallas-B1'), (12, 7, 'Dallas-B2'),
(13, 11, 'Austin-C1'), (14, 5, 'Austin-C1'), (15, 19, 'Austin-C2'),
(16, 13, 'Austin-C2'), (17, 28, 'Dallas-C1'), (18, 17, 'Dallas-C1'),
(19, 21, 'Dallas-C2'), (20, 10, 'Dallas-C2'), (21, 15, 'Austin-A1'),
(22, 6, 'Austin-A2'), (23, 14, 'Austin-B1'), (24, 9, 'Austin-B2'),
(25, 11, 'Dallas-A1'), (26, 8, 'Dallas-A2'), (27, 16, 'Dallas-B1'),
(28, 22, 'Austin-C1'), (29, 13, 'Austin-C2'), (30, 19, 'Dallas-C1'),
(31, 7, 'Dallas-C2'), (32, 10, 'Austin-A1'), (33, 15, 'Austin-A2'),
(34, 4, 'Austin-B1'), (35, 12, 'Austin-B2'), (36, 8, 'Dallas-A1'),
(37, 20, 'Dallas-A2'), (38, 6, 'Dallas-B1'), (39, 18, 'Dallas-B2'),
(40, 11, 'Austin-C1'), (41, 9, 'Austin-C2'), (42, 14, 'Dallas-C1'),
(43, 7, 'Dallas-C2'), (44, 23, 'Austin-A1'), (45, 16, 'Austin-A2'),
(46, 0, 'Dallas-A1'), (47, 3, 'Dallas-B1'), (48, 12, 'Austin-B1'),
(49, 8, 'Austin-C1'), (50, 5, 'Dallas-C1');

-- Insert Sample Users 
INSERT INTO users (username, email, role) VALUES
('admin', 'admin@bookshelf.org', 'admin'),
('librarian1', 'librarian@ilovebooks.com', 'editor'),
('viewer2', 'justlooking@peruse.it', 'viewer');