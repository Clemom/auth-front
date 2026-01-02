import AuthLayout from "@/layouts/AuthLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "react-router-dom"

export default function Login() {
    return (
        <AuthLayout>
            <div className="space-y-6">
                <h1 className="text-2xl font-bold text-center">Se connecter</h1>

                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="user@exemple.com" />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password">Mot de passe</Label>
                    <Input id="password" type="password" />
                </div>

                <Button className="w-full">Connexion</Button>

                <Link to="/register" className="text-sm text-muted-foreground hover:underline">Créer un compte</Link>
            </div>
        </AuthLayout>
    )
}
