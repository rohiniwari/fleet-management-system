
const supabase = require("../config/supabase");

exports.addVehicle = async (req,res)=>{
 const { name, registration_number, allowed_passengers, rate_per_km, owner_id } = req.body;
 const { data, error } = await supabase.from("vehicles")
   .insert([{ name, registration_number, allowed_passengers, rate_per_km, owner_id }]);
 if(error) return res.status(400).json({ error: error.message });
 res.json({ message:"Vehicle added" });
};

exports.assignDriver = async (req,res)=>{
 const { driver_id } = req.body;
 const { vehicleId } = req.params;
 const { error } = await supabase.from("vehicles")
   .update({ driver_id }).eq("id", vehicleId);
 if(error) return res.status(400).json({ error: error.message });
 res.json({ message:"Driver assigned" });
};

exports.getVehicle = async (req,res)=>{
 const { vehicleId } = req.params;
 const { data } = await supabase.from("vehicles").select("*").eq("id", vehicleId).single();
 res.json(data);
};
