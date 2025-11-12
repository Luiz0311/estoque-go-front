import './CreateProduct.css'
import { useState } from 'react'

interface FieldProps {
    id: string
    label: string
    placeholder: string
    value: string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

function Field({ id, label, placeholder, value, onChange }: FieldProps) {
    return (
        <div className="field">
            <label htmlFor={id}>{label}</label>
            <input
                id={id}
                name={id}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
        </div>
    )
}

export default function CreateProduct() {
    const [form, setForm] = useState({
        nome: '',
        tipo: '',
        preco: '',
        quantidade: ''
    })

    const fields = [
        { id: 'nome', label: 'Nome', placeholder: 'Ex: Geladeira Frost Free' },
        { id: 'tipo', label: 'Tipo', placeholder: 'Ex: Eletrodoméstico' },
        { id: 'preco', label: 'Preço', placeholder: 'Ex: 3499.90' },
        { id: 'quantidade', label: 'Quantidade', placeholder: 'Ex: 5' }
    ]

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        const data = {
            name: form.nome,
            type: form.tipo,
            price: parseFloat(form.preco),
            amount: parseInt(form.quantidade),
        }

        fetch('http://localhost:8080/api/products', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        })
    }

    return (
        <div className="container">
            <form className="form" onSubmit={handleSubmit}>
                <h1>Criar Produto</h1>

                {fields.map(field => (
                    <Field
                        key={field.id}
                        id={field.id}
                        label={field.label}
                        placeholder={field.placeholder}
                        value={form[field.id as keyof typeof form]}
                        onChange={handleChange}
                    />
                ))}

                <button type="submit">Salvar Produto</button>
            </form>
        </div>
    )
}
