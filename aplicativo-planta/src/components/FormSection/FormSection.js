import React, { useState } from 'react';
import {
  Section,
  Form,
  Label,
  Input,
  ErrorMsg,
  SubmitBtn
} from './FormSection.styles';

export function FormSection() {
  const [form, setForm] = useState({ nome: '', email: '', motivo: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.nome.trim()) newErrors.nome = 'Nome é obrigatório.';
    if (!form.email.trim()) {
      newErrors.email = 'Email é obrigatório.';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Email inválido.';
    }
    if (!form.motivo.trim()) newErrors.motivo = 'Motivo é obrigatório.';
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      // Envie para backend aqui, se desejar!
    } else {
      setErrors(newErrors);
      setSubmitted(false);
    }
  };

  return (
    <Section>
      <Form onSubmit={handleSubmit} noValidate>
        <div>
          <Label htmlFor="nome">Nome</Label>
          <Input
            id="nome"
            name="nome"
            type="text"
            value={form.nome}
            onChange={handleChange}
            aria-invalid={!!errors.nome}
            aria-describedby="nome-erro"
            required
          />
          {errors.nome && <ErrorMsg id="nome-erro">{errors.nome}</ErrorMsg>}
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby="email-erro"
            required
          />
          {errors.email && <ErrorMsg id="email-erro">{errors.email}</ErrorMsg>}
        </div>

        <div>
          <Label htmlFor="motivo">Motivo</Label>
          <Input
            id="motivo"
            name="motivo"
            type="text"
            value={form.motivo}
            onChange={handleChange}
            aria-invalid={!!errors.motivo}
            aria-describedby="motivo-erro"
            required
          />
          {errors.motivo && <ErrorMsg id="motivo-erro">{errors.motivo}</ErrorMsg>}
        </div>

        <SubmitBtn type="submit">Enviar</SubmitBtn>
        {submitted && <span style={{ color: '#388e3c', marginTop: 8 }}>Formulário enviado com sucesso!</span>}
      </Form>
    </Section>
  );
}