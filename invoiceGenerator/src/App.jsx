import React, { useState } from "react"
import "animate.css"
import "./App.css"
import { ChevronRight, Plus, Printer } from "lucide-react"
import { Button, Drawer, Form, Input, Tooltip } from "antd"

const App = () => {
  const [open, setOpen] = useState(false)

  const handleClose = () => {
    setOpen(false)
  }

  const formSchema = [
    {
      label: "Company name",
      name: "companyName",
      required: true
    },
    {
      label: "Company email",
      name: "companyEmail",
      required: true
    },
    {
      label: "Company Address",
      name: "companyAddress",
      required: true
    },
    {
      label: "Company state",
      name: "companyState",
      required: true
    },
    {
      label: "Company country",
      name: "companyCountry",
      required: true
    },
    {
      label: "Company Pincode",
      name: "CompanyPincode",
      required: true
    }
  ]

  const generateInvoice = (values) => {
    console.log(values)
  }

  return (
    <div className="bg-red-200 min-h-screen">
      <div>

      </div>
      <div className="fixed -translate-y-1/2 top-1/2 left-0 bg-white rounded-r-lg p-6 flex flex-col gap-4 shadow-lg">
          <Tooltip title="Create a new invoice">
            <button onClick={()=>setOpen(true)} className="bg-blue-500 text-white p-2 rounded hover:scale-105 transition duration-300 active:scale-80">
              <Plus />
            </button>
          </Tooltip>
        
          <Tooltip title="Print your invoice">
            <button className="bg-blue-500 text-white p-2 rounded hover:scale-105 transition duration-300 active:scale-80">
              <Printer />
            </button>
          </Tooltip>
      </div>
      <Drawer open={open} onClose={handleClose} title="Create a new Invoice" size={720}>
        <div>
          <Form layout="vertical" onFinish={generateInvoice}>
            {
              formSchema.map((item, index)=>(
                <Form.Item
                  key={index}
                  label={<h1 className="font-medium text-base">{item.label}</h1>}
                  name={item.name}
                  rules={[{required: item.required}]}
                >
                  <Input 
                    size="large"
                  />
                </Form.Item>
              ))
            }

            <Form.Item>
              <Button size="large" htmlType="submit" type="primary">Generate</Button>
            </Form.Item>
          </Form>
        </div>
      </Drawer>
    </div>
  )
}

export default App