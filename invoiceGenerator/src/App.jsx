import React, { useState } from "react"
import "animate.css"
import "./App.css"
import { ChevronRight, MinusIcon, Plus, PlusSquareIcon, Printer } from "lucide-react"
import { Button, DatePicker, Divider, Drawer, Form, Input, InputNumber, Select, Space, Tooltip } from "antd"
import { lazy } from "react"

const App = () => {
  const [open, setOpen] = useState(false)

  const handleClose = () => {
    setOpen(false)
  }

  const formSchema = [
    {
      label: "Invoice no",
      name: "invoiceno",
      required: true
    },
    {
      label: "Date",
      name: "date",
      required: true
    },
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
    },
    {
      label: "Company gst",
      name: "CompanyGst",
      required: true
    }, {
      label: "Customer name",
      name: "CustomeName",
      required: true
    },
    {
      label: "Customer email",
      name: "CustomeEmail",
      required: true
    },
    {
      label: "Customer Address",
      name: "CustomeAddress",
      required: true
    },
    {
      label: "Customer state",
      name: "CustomeState",
      required: true
    },
    {
      label: "Customer country",
      name: "CustomeCountry",
      required: true
    },
    {
      label: "Customer Pincode",
      name: "CustomePincode",
      required: true
    },
    {
      label: "Choose payment method",
      name: "paymentMethod",
      required: true,
      options: [
        {
          label: "Bank",
          value: "bank"
        },
        {
          label: "UPI",
          value: "upi"
        }
      ]
    },
    {
      label: "Transection id",
      name: "transectionId",
      required: true
    },
    {
      label: "Due date",
      name: "dueDate",
      required: true
    },
    {
      label: "Gst rate",
      name: "gstRate",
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
          <button onClick={() => setOpen(true)} className="bg-blue-500 text-white p-2 rounded hover:scale-105 transition duration-300 active:scale-80">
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
          <Form layout="vertical" onFinish={generateInvoice} className="grid grid-cols-2 gap-x-6">
            {
              formSchema.map((item, index) => {
                if (item.name == "date" || item.name === "dueDate") {
                  return (
                    <Form.Item
                      key={index}
                      label={<h1 className="font-medium text-base">{item.label}</h1>}
                      name={item.name}
                      rules={[{ required: item.required }]}
                    >
                      <DatePicker size="large" className="!w-full" />
                    </Form.Item>
                  )
                }

                if (item.name === "paymentMethod") {
                  return (
                    <Form.Item
                      key={index}
                      label={<h1 className="font-medium text-base">{item.label}</h1>}
                      name={item.name}
                      rules={[{ required: item.required }]}
                    >
                      <Select size="large" className="!w-full" options={item.options} placeholder="Choose payment method" />
                    </Form.Item>
                  )
                }

                return (
                  <Form.Item
                    key={index}
                    label={<h1 className="font-medium text-base">{item.label}</h1>}
                    name={item.name}
                    rules={[{ required: item.required }]}
                  >
                    <Input
                      size="large"
                    />
                  </Form.Item>
                )
              })
            }

            <Divider>
              Product Detaills
            </Divider>

            <Form.List name="users">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline" className="col-span-2">
                      <Form.Item
                        {...restField}
                        name={[name, 'item']}
                        rules={[{ required: true, message: 'item is missing' }]}
                      >
                        <Input placeholder="item" size="large"/>
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, 'qty']}
                        rules={[{ required: true, message: 'Quantity is missing' }]}
                      >
                        <InputNumber placeholder="Quantity" size="large" className="!w-full"/>
                      </Form.Item>

                      <Form.Item
                        {...restField}
                        name={[name, 'rate']}
                        rules={[{ required: true, message: 'rate is missing' }]}
                      >
                        <InputNumber placeholder="rate" className="!w-full" size="large"/>
                      </Form.Item>
                      <MinusIcon onClick={() => remove(name)} />
                    </Space>
                  ))}
                  <Form.Item>
                    <Button type="dashed" onClick={() => add()} block icon={<PlusSquareIcon />} size="large">
                      Add Products
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>

            <Form.Item className="col-span-2">
              <Button size="large" htmlType="submit" type="primary">Generate</Button>
            </Form.Item>
          </Form>
        </div>
      </Drawer>
    </div>
  )
}

export default App