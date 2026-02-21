import clientPromise from "@/lib/mongodb"

export async function POST(request) {
    const body = await request.json()
    const client = await clientPromise
    const db = client.db("bittree")
    const collection = db.collection("links")
 
    //if the handle has been claimed already you cannot create a bittree with that handle
    const doc = await collection.findOne({handle: body.handle})

    console.log("test",doc)
    if(doc){
        return Response.json({success: false, error: true, message: "Handle already claimed. Use another one!", result: null})
    }

    const result = await collection.insertOne(body)
    
  return Response.json({ success: true, error: false, message: 'Your Bittree has been added', result: result })
} 