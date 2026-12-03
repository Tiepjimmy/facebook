import {BadRequestException, Injectable} from '@nestjs/common';
import { PrismaService } from "../../../prisma/prisma.service";
import {
    CURRENCY_SYMBOL,
    DEFAULT_CURRENCY,
    isCurrencyCode
} from "../../../common/constants/currency";

@Injectable()
export class ExtentionService {
    constructor(
        private prisma: PrismaService
    ) {}

    async getConfig(email: string) {

        const user =
            await this.findUser(email);

        // =======================
        // USER NOT FOUND
        // =======================

        if(!user){
            return [];
        }

        // =======================
        // CHECK EXPIRED
        // =======================

        const isExpired =
            this.isExpired(user.endDate);

        // =======================
        // AUTO UPDATE STATUS
        // =======================

        if(isExpired){

            await this.disableUser(
                user.id
            );

            return [];
        }

        // =======================
        // USER BLOCKED
        // =======================

        if(!user.status){
            return [];
        }

        // =======================
        // GET CONFIG
        // =======================

        return await this.getConfigs(
            user.id
        );
    }

    async getConfigTotal(email: string) {

        const user = await this.findUser(email);

        // =======================
        // USER NOT FOUND
        // =======================

        if(!user){
            return [];
        }

        // =======================
        // CHECK EXPIRED
        // =======================

        const isExpired =
            this.isExpired(user.endDate);

        // =======================
        // AUTO UPDATE STATUS
        // =======================

        if(isExpired){

            await this.disableUser(
                user.id
            );

            return [];
        }

        // =======================
        // USER BLOCKED
        // =======================

        if(!user.status){
            return [];
        }

        // =======================
        // GET CONFIG
        // =======================

        return await this.getConfigTotals(
            user.id
        );
    }

    // =========================
    // GET CURRENCY (đ / $)
    // =========================

    async getCurrency(email: string) {

        const user = await this.findUser(email);

        const config = user
            ? await this.prisma.configTotal.findFirst({
                where: {
                    userId: user.id
                },
                orderBy: {
                    id: 'asc'
                }
            })
            : null;

        // Chưa cấu hình => mặc định VND (đ)
        const currency = isCurrencyCode(config?.currency)
            ? config.currency
            : DEFAULT_CURRENCY;

        return {
            currency,
            symbol: CURRENCY_SYMBOL[currency]
        };
    }

    // =========================
    // FIND USER
    // =========================

    private async findUser(
        email: string
    ){

        return this.prisma.user.findUnique({

            where: {
                email
            }

        });
    }

    // =========================
    // CHECK EXPIRED
    // =========================

    private isExpired(
        endDate: Date | null
    ){

        if(!endDate){
            return true;
        }

        return (
            new Date() > endDate
        );
    }

    // =========================
    // AUTO DISABLE USER
    // =========================

    private async disableUser(
        userId: bigint
    ){

        await this.prisma.user.update({

            where: {
                id: userId
            },

            data: {
                status: false
            }

        });
    }

    // =========================
    // GET CONFIGS
    // =========================

    private async getConfigs(
        userId: bigint
    ){

        const configs =
            await this.prisma
                .fbOverrideConfig
                .findMany({

                    where: {
                        userId,
                        isActive: true
                    },

                    orderBy: {
                        rowIndex: 'asc'
                    }

                });

        return configs.map(
            this.mapRow
        );
    }

    // =========================
    // GET CONFIGS
    // =========================

    private async getConfigTotals(
        userId: bigint
    ){
        const configs =
            await this.prisma
                .configTotal
                .findFirst({
                    where: {
                        userId,
                    },

                    orderBy: {
                        id: 'asc'
                    }

                });

        if (!configs) {
            throw new BadRequestException('Không tìm thấy bản ghi!');
        }
        return {
            result: configs.result,
            total: configs.total,

        };
    }

    // =========================
    // MAP ROW
    // =========================

    private mapRow(row: any){

        return {

            index:
            row.rowIndex,

            click:
            row.clickValue,

            pricePerClick:
                Number(
                    row.pricePerClick
                )

        };
    }
}
