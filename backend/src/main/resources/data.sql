INSERT INTO products (title, artist, genre, format, price, stock, image_url)
SELECT *
FROM (
    VALUES
        ('Abbey Road', 'The Beatles', 'Rock', 'VINYL', 29.99, 10, '/images/abbey-road.jpg'),
        ('Thriller', 'Michael Jackson', 'Pop', 'CD', 14.99, 15, '/images/thriller.jpg'),
        ('Rumours', 'Fleetwood Mac', 'Rock', 'VINYL', 27.99, 8, '/images/rumours.jpg'),
        ('Back to Black', 'Amy Winehouse', 'Soul', 'VINYL', 24.99, 6, '/images/back-to-black.jpg'),
        ('Nevermind', 'Nirvana', 'Grunge', 'CD', 12.99, 12, '/images/nevermind.jpg'),
        ('Random Access Memories', 'Daft Punk', 'Electronic', 'VINYL', 34.99, 5, '/images/random-access-memories.jpg'),
        ('AM', 'Arctic Monkeys', 'Indie', 'VINYL', 25.99, 7, '/images/am.jpg'),
        ('21', 'Adele', 'Pop', 'CD', 11.99, 20, '/images/21.jpg'),
        ('The Dark Side of the Moon', 'Pink Floyd', 'Rock', 'VINYL', 32.99, 4, '/images/dark-side-of-the-moon.jpg'),
        ('Hybrid Theory', 'Linkin Park', 'Rock', 'CD', 13.99, 9, '/images/hybrid-theory.jpg'),
        ('Discovery', 'Daft Punk', 'Electronic', 'CD', 15.99, 0, '/images/discovery.jpg'),
        ('Born to Die', 'Lana Del Rey', 'Pop', 'VINYL', 28.99, 3, '/images/born-to-die.jpg'),
        ('Eternal Sunshine', 'Ariana Grande', 'Pop', 'VINYL', 29.99, 10, '/images/eternal-sunshine.jpg'),
        ('Planet Her', 'Doja Cat', 'Hip Hop', 'CD', 16.99, 8, '/images/planet-her.jpg'),
        ('Starboy', 'The Weeknd', 'R&B', 'VINYL', 32.99, 6, '/images/starboy.jpg'),
        ('you seem pretty sad for a girl so in love', 'Olivia Rodrigo', 'Pop', 'CD', 17.99, 12, '/images/you-seem-pretty-sad.jpg'),
        ('LUX', 'Rosalía', 'Pop', 'VINYL', 34.99, 15, '/images/lux.jpg'),
        ('Hatful of Hollow', 'The Smiths', 'Indie', 'VINYL', 26.99, 4, '/images/hatful-of-hollow.jpg')
) AS initial_products(title, artist, genre, format, price, stock, image_url)
WHERE NOT EXISTS (SELECT 1 FROM products);