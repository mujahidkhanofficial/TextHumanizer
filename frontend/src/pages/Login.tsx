import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { authService } from '../services/auth.service';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';

const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormValues) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await authService.login(data);
            login(response.token, response.data.user);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to login');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8 glass-panel p-8 rounded-3xl animate-float">
                <div>
                    <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-white text-glow">
                        Welcome Back
                    </h2>
                    <p className="mt-2 text-center text-sm text-white/60">
                        Or{' '}
                        <Link to="/register" className="font-medium text-blue-400 hover:text-blue-300 transition-colors">
                            create a new account
                        </Link>
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="email" className="text-white/80 ml-1">Email address</Label>
                            <Input
                                id="email"
                                type="email"
                                autoComplete="email"
                                {...register('email')}
                                className={errors.email ? 'border-red-500/50 ring-red-500/20' : ''}
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-400 ml-1">{errors.email.message}</p>
                            )}
                        </div>
                        <div>
                            <Label htmlFor="password" className="text-white/80 ml-1">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                autoComplete="current-password"
                                {...register('password')}
                                className={errors.password ? 'border-red-500/50 ring-red-500/20' : ''}
                            />
                            {errors.password && (
                                <p className="mt-1 text-sm text-red-400 ml-1">{errors.password.message}</p>
                            )}
                        </div>
                    </div>

                    {error && (
                        <div className="rounded-2xl bg-red-500/10 border border-red-500/20 p-4 backdrop-blur-md">
                            <div className="flex">
                                <div className="ml-3">
                                    <h3 className="text-sm font-medium text-red-200">{error}</h3>
                                </div>
                            </div>
                        </div>
                    )}

                    <div>
                        <Button type="submit" className="w-full h-12 text-lg shadow-lg shadow-blue-500/20" disabled={isLoading}>
                            {isLoading ? 'Signing in...' : (
                                <span className="flex items-center gap-2">
                                    <LogIn className="w-5 h-5" />
                                    Sign in
                                </span>
                            )}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
