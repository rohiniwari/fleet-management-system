
const supabase = require("../config/supabase");

exports.createTrip = async (req,res)=>{
 const { customer_id, vehicle_id, passengers, distance_km } = req.body;
 const { data:vehicle } = await supabase.from("vehicles").select("*").eq("id", vehicle_id).single();

 if(!vehicle.isAvailable) return res.status(400).json({ message:"Vehicle not available" });
 if(passengers > vehicle.allowed_passengers)
   return res.status(400).json({ message:"Passenger limit exceeded" });

 await supabase.from("vehicles").update({ isAvailable:false }).eq("id", vehicle_id);
 const { error } = await supabase.from("trips").insert([{ ...req.body }]);
 if(error) return res.status(400).json({ error:error.message });
 res.json({ message:"Trip created" });
};

exports.updateTrip = async (req, res) => {
 const { tripId } = req.params;
 const updates = req.body;
 const { error } = await supabase.from("trips").update(updates).eq("id", tripId);
 if (error) return res.status(400).json({ error: error.message });
 res.json({ message: "Trip updated" });
};

exports.getTrip = async (req, res) => {
 const { tripId } = req.params;
 const { data, error } = await supabase.from("trips").select("*").eq("id", tripId).single();
 if (error) return res.status(400).json({ error: error.message });
 res.json(data);
};

exports.deleteTrip = async (req, res) => {
 const { tripId } = req.params;
 const { error } = await supabase.from("trips").delete().eq("id", tripId);
 if (error) return res.status(400).json({ error: error.message });
 res.json({ message: "Trip deleted" });
};

exports.endTrip = async (req,res)=>{
 const { tripId } = req.params;
 const { data:trip } = await supabase.from("trips").select("*").eq("id",tripId).single();
 const { data:vehicle } = await supabase.from("vehicles").select("*").eq("id",trip.vehicle_id).single();

 const cost = trip.distance_km * vehicle.rate_per_km;
 await supabase.from("trips").update({ isCompleted:true, tripCost:cost }).eq("id",tripId);
 await supabase.from("vehicles").update({ isAvailable:true }).eq("id",trip.vehicle_id);

 res.json({ message:"Trip ended", cost });
};
