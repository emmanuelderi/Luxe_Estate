-- setup_featured.sql
-- Run this script in your Supabase SQL Editor to enforce the 3 featured properties limit

-- 1. Ensure `is_featured` column exists (in case it wasn't added yet)
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT false;

-- 2. Create the constraint function to limit featured properties to a maximum of 3
CREATE OR REPLACE FUNCTION enforce_featured_limit()
RETURNS trigger AS $$
BEGIN
  IF NEW.is_featured = true THEN
    -- Count how many properties are already featured (excluding the current one being updated)
    IF (SELECT COUNT(*) FROM public.properties WHERE is_featured = true AND id != NEW.id) >= 3 THEN
      RAISE EXCEPTION 'Cannot have more than 3 featured properties. Please unfeature a property first.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. Bind the trigger to the properties table
DROP TRIGGER IF EXISTS check_featured_limit_trigger ON public.properties;
CREATE TRIGGER check_featured_limit_trigger
BEFORE INSERT OR UPDATE ON public.properties
FOR EACH ROW EXECUTE FUNCTION enforce_featured_limit();
