import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const schema = z.object({
  shares: z
    .array(z.string().min(1, 'Required'))
    .refine(
      (shares) => shares.reduce((sum, share) => sum + Number(share), 0) === 100,
      'Must add up to 100',
    ),
});

export default function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { shares: ['', ''] },
  });

  return (
    <form onSubmit={handleSubmit(() => {})}>
      <input {...register('shares.0')} />
      <p>{errors.shares?.[0]?.message}</p>
      <input {...register('shares.1')} />
      <p>{errors.shares?.[1]?.message}</p>
      <p>{errors.shares?.root?.message}</p>
      <p>isValid: {String(isValid)}</p>
      <button>Submit</button>
    </form>
  );
}
