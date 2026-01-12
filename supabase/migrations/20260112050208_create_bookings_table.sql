/*
  # Create bookings table for video editing business

  1. New Tables
    - `bookings`
      - `id` (uuid, primary key)
      - `name` (text) - Customer name
      - `social_handle` (text) - Instagram/YouTube handle
      - `video_type` (text) - Type of video they want edited
      - `contact` (text) - Phone or email
      - `message` (text, optional) - Additional message
      - `created_at` (timestamptz) - Booking timestamp
      
  2. Security
    - Enable RLS on `bookings` table
    - Add policy for public to insert bookings (contact form)
    - Add policy for authenticated admin to view all bookings
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  social_handle text NOT NULL,
  video_type text NOT NULL,
  contact text NOT NULL,
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a booking"
  ON bookings
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all bookings"
  ON bookings
  FOR SELECT
  TO authenticated
  USING (true);