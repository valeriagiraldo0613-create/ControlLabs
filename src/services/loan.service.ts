import { ICreateLoanDTO } from '../dtos/loan.dto';
import { DomainError } from '../errors/domain.error';
import { Loan, LoanFilters, LoanRepository } from '../repositories/loan.repository';
import { UserRepository } from '../repositories/user.repository';

export class LoanService {
  constructor(
    private readonly loanRepository: LoanRepository,
    private readonly userRepository: UserRepository
  ) {}
  public async createLoan(input: ICreateLoanDTO): Promise<Loan> {
    const instructorIsActive = await this.userRepository.isActiveInstructor(input.instructorId);
    if (!instructorIsActive) {
      throw new DomainError('VALIDATION_ERROR', 'El instructor destinatario no existe o no está activo.');
    }
    return this.loanRepository.create(input);
  }
  public getLoans(filters: LoanFilters = {}): Promise<Loan[]> { return this.loanRepository.findAll(filters); }

  public async getLoanDetail(id: string, scope: LoanFilters = {}): Promise<Loan> {
    const loan = await this.loanRepository.findById(id);
    if (!loan) throw new DomainError('NOT_FOUND', 'No existe el préstamo solicitado.');
    if ((scope.guardaId && loan.guardaId !== scope.guardaId) ||
        (scope.instructorId && loan.instructorId !== scope.instructorId)) {
      throw new DomainError('NOT_FOUND', 'No existe el préstamo solicitado.');
    }
    return loan;
  }

  public async acceptLoan(id: string, instructorId: string): Promise<Loan> {
    const current = await this.loanRepository.findById(id);
    if (!current) throw new DomainError('NOT_FOUND', 'No existe el préstamo.');
    if (current.instructorId !== instructorId) throw new DomainError('FORBIDDEN', 'Este préstamo no está asignado a tu usuario.');
    const updated = await this.loanRepository.updateStatus(id, 'PENDIENTE_APROBACION', 'APROBADO_Y_FIRMADO');
    if (updated) return updated;
    throw new DomainError('CONFLICT', 'El préstamo ya fue aceptado.');
  }
}
