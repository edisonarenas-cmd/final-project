import { Body, Controller, Injectable, Post, UnauthorizedException, UseGuards, ExecutionContext, CanActivate } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { IsString, MinLength } from 'class-validator';
import { Employee } from './entities.js';
import * as bcrypt from 'bcrypt';

export class LoginDto { @IsString() username: string; @IsString() @MinLength(8) password: string; }
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const [scheme, token] = (request.headers.authorization ?? '').split(' ');
    if (scheme !== 'Bearer' || !token) throw new UnauthorizedException('Bearer token required');
    try { request.user = this.jwt.verify(token); return true; } catch { throw new UnauthorizedException('Invalid or expired token'); }
  }
}
@Injectable()
export class AuthService {
  constructor(@InjectRepository(Employee) private readonly employees: Repository<Employee>, private readonly jwt: JwtService) {}
  async login(username: string, password: string) {
    const user = await this.employees.createQueryBuilder('employee').addSelect('employee.password').where('employee.username = :username', { username }).getOne();
    if (!user || !(await bcrypt.compare(password, user.password))) throw new UnauthorizedException('Invalid username or password');
    return { access_token: await this.jwt.signAsync({ sub: user.employeeId, username: user.username, role: user.role }), token_type: 'Bearer' };
  }
}
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}
  @Post('login') login(@Body() dto: LoginDto) { return this.auth.login(dto.username, dto.password); }
}
