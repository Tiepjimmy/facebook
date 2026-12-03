import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from "../../../prisma/prisma.service";
import { ListDto }  from "../config-total/dto/list.dto";
import { ROLE } from "../../../common/constants/role";
import { CreateConfigTotalDto } from "../config-total/dto/create.dto";
import { isCurrencyCode } from "../../../common/constants/currency";

@Injectable()
export class ConfigTotalService {

    constructor(
        private prisma: PrismaService
    ) {}

    async getList(email: string, role: string): Promise<ListDto[]> {
        const user = await this.prisma.user.findUnique({
            where: { email }
        });

        const now = new Date();

        if (!user || !user.status || (user.endDate && user.endDate < now)) {
            return [];
        }

        const results = await (async () => {
            if (role === ROLE.ADMIN) {
                return await this.prisma.configTotal.findMany({
                    orderBy: { id: 'desc' },
                    include: { user: true }
                });
            } else {
                return await this.prisma.configTotal.findMany({
                    where: {
                        userId: user.id
                    },
                    orderBy: { id: 'asc' }
                });
            }
        })();

        return results.map((item: any) => ({
            id: item.id,
            result: item.result,
            total: item.total,
            currency: item.currency,
            createdAt: item.createdAt,
            updatedAt: item.updatedAt,
        }));
    }

    async create(email: string, dto: CreateConfigTotalDto) {
        const user =
            await this.prisma.user.findUnique({
                where: { email }
            });

        if (!user) {
            throw new BadRequestException('Tài khoản không tồn tại!');
        }

        const config = await this.prisma.configTotal.findFirst({
            where: {
                userId: user.id
            },
        });

        if (config) {
            throw new BadRequestException('Tài khoản không tồn tại!');
        }

        return this.prisma.configTotal.create({
            data: {
                userId: user.id,
                result: dto.result,
                total: dto.total,
                currency: this.parseCurrency(dto.currency)
            }
        });
    }

    async findOne(id: string) {
        return this.prisma.configTotal.findUnique({
            where: {
                id: BigInt(id)
            }
        });
    }

    async update(id: string, dto: any) {
        return this.prisma.configTotal.update({
            where: {
                id: BigInt(id)
            },
            data: {
                result: dto.result,
                total: dto.total,
                currency: this.parseCurrency(dto.currency)
            }
        });
    }

    // undefined => giữ nguyên (update) / dùng default của DB (create)
    private parseCurrency(value: unknown) {
        if (value === undefined || value === null) {
            return undefined;
        }

        const code = String(value).toUpperCase();

        if (!isCurrencyCode(code)) {
            throw new BadRequestException('Đơn vị tiền tệ không hợp lệ (VND hoặc USD)!');
        }

        return code;
    }

    async remove(id: string) {
        return this.prisma.configTotal.delete({
            where: {
                id: BigInt(id)
            },
        });
    }
}
