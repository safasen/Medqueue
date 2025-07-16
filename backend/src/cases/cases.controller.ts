import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { CasesService } from './cases.service';
import { JwtAuthGuard } from 'src/auth/jwtAuth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { ROLES } from 'src/common/decorators/roles.decorator';
import { CreateCaseDto } from './dto/cases.dto';
import { ReqWithUser } from 'src/common/interfaces/req-with-user.interface';

@Controller('cases')
export class CasesController {
    constructor(private casesService: CasesService) {}

    @UseGuards(JwtAuthGuard, RolesGuard)
    @ROLES('DOCTOR')
    @Get()
    async getAssignedCases(@Req() req: ReqWithUser) {
    const doctorId = req.user.userId;
    return this.casesService.getCasesForDoctor(doctorId);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @ROLES('PATIENT')
    @Get('me')
    async getMyCases(@Req() req: ReqWithUser) {
    const user = req.user;
    return this.casesService.getCasesByPatient(user.userId);
    }


    @UseGuards(JwtAuthGuard, RolesGuard)
    @ROLES('PATIENT')
    @Post()
    async submitCase(@Req() req: ReqWithUser, @Body() createCaseDto: CreateCaseDto) {
        const user = req.user
        return this.casesService.createCase(user, createCaseDto);
    }
}
