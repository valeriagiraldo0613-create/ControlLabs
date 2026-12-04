
import { prisma } from './db/prisma';
import { PrismaLoanRepository } from './repositories/prisma-loan.repository';
import { LoanService } from './services/loan.service';
import { PrismaUserRepository } from './repositories/prisma-user.repository';
import { UserService } from './services/user.service';

const loanRepository = new PrismaLoanRepository(prisma);
const userRepository = new PrismaUserRepository(prisma);

export const loanService = new LoanService(loanRepository, userRepository);
export const userService = new UserService(userRepository);
