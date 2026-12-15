import Signer from "./signer"

let NodeError = Error

export namespace Partner {
	export class Error extends NodeError {
		/** 
		 * The endpoint of which the client requested, and the error returned from.
		 * 
		 * Set to the Partner.Error object for logging convenience.
		*/
		endpoint: string
		/** 
		 * The method of which the client requested, and the error returned from.
		 * 
		 * Set to the Partner.Error object for logging convenience.
		*/
		method: "query" | "command"
		/** 
		 * The API of which the client requested, and the error returned from.
		 * 
		 * Set to the Partner.Error object for logging convenience.
		*/
		api: string
		/** 
		 * The API input of which the client requested, and the error returned from.
		 * 
		 * Set to the Partner.Error object for logging convenience.
		*/
		input: any
		/** 
		 * The statusCode is the native HTTP status code returned from the server.
		*/
		statusCode: number
		/** 
		 * The code is the custom error code returned from the server.
		 * 
		 * Use this attribute to handle errors in different ways.
		*/
		code: string
		/** 
		 * The message is the custom error message returned from the server.
		*/
		message: string
		/** 
		 * The cause is an optional attribute set when there is root cause for this error.
		 */
		cause?: unknown

		constructor(endpoint: string, method: "query" | "command", api: string, input: any, statusCode: number, code: string, message: string, cause?: unknown) {
			super(message)
			this.endpoint = endpoint
			this.method = method
			this.api = api
			this.input = input
			this.statusCode = statusCode
			this.code = code
			this.message = message
			this.cause = cause
		}
	}
	/** Allocation represents an asset allocation within a portfolio. */
	export interface Allocation {
		/** ID is the ID of the asset. */
		id: string
		/** Name is the name of the asset. */
		name: string
		/** ShortName is the abbreviated name of the asset. */
		shortName: string
		/** Code is the code of the asset. */
		code: string
		/** Type is the asset type. */
		type: string
		/** ExposurePercentage is the current exposure percentage of the asset. */
		exposurePercentage: number
		/** TargetExposurePercentage is the target exposure percentage of the asset. */
		targetExposurePercentage: number
		/** FundClassSequence is the display sequence of the fund class. */
		fundClassSequence: number
		/** FundClassLabel is the display label of the fund class. */
		fundClassLabel: string
		/** CanDistribute reports whether the asset can be distributed. */
		canDistribute: boolean
		/** DistributedAmount is the amount distributed from the asset. */
		distributedAmount: number
		/** NetInflow is the net inflow amount of the asset. */
		netInflow: number
		/** PnlAmount is the profit or loss amount of the asset. */
		pnlAmount: number
		/** PnlPercentage is the profit or loss percentage of the asset. */
		pnlPercentage: number
		/** QuoteAsset is the quote asset used for valuation. */
		quoteAsset: string
		/** TotalInflow is the total inflow amount of the asset. */
		totalInflow: number
		/** TotalOutflow is the total outflow amount of the asset. */
		totalOutflow: number
		/** TotalRebate is the total rebate amount received for the asset. */
		totalRebate: number
		/** TotalDividendReinvested is the total dividend amount reinvested into the asset. */
		totalDividendReinvested: number
		/** Units is the number of units held. */
		units: number
		/** UnitPrice is the current unit price of the asset. */
		unitPrice: number
		/** Value is the current value of the asset. */
		value: number
		/** ValuationDate is the date of the asset valuation. */
		valuationDate: string
		/** TotalBuy is the total amount bought. */
		totalBuy: number
		/** TotalSell is the total amount sold. */
		totalSell: number
		/** TotalDeposit is the total deposit amount. */
		totalDeposit: number
		/** TotalWithdrawal is the total withdrawal amount. */
		totalWithdrawal: number
		/** TotalFees is the total fee amount charged. */
		totalFees: number
		/** MinimumExposurePercentage is the minimum allowed exposure percentage of the asset. */
		minimumExposurePercentage: number
		/** Group is the group or category of the asset. */
		group: string
		/** Class is the class of the asset. */
		class: string
		/** HexColor is the color used to represent the asset. */
		hexColor: string
		/** ImageUrl is the URL of the asset image. */
		imageUrl: string
		/** IsFiat reports whether the asset is a fiat currency. */
		isFiat: boolean
		/** Title is the primary display title of the asset. */
		title: string
		/** Subtitle is the secondary display text of the asset. */
		subtitle: string
		/** ShariahCompliant reports whether the asset is Shariah-compliant. */
		shariahCompliant: boolean
		/** Objective describes the investment objective of the asset. */
		objective: string
		/** FundProvider is the provider or manager of the fund. */
		fundProvider: string
		/** ListingDate is the date the asset was listed or made available. */
		listingDate: string
		/** ExternalURL is the URL to the asset's external page or document. */
		externalUrl: string
	}

	/** Bank represents a bank available for selection. */
	export interface Bank {
		/** Name is the name of the bank. */
		name: string
		/** Bic is the bank's Business Identifier Code (BIC). */
		bic: string
		/** ImageUrl is the URL of the bank's logo. */
		imageUrl: string
	}

	/** BankAccount represents a client's registered bank account. */
	export interface BankAccount {
		/** ClientAccountID is the ID of the client account associated with the bank account. */
		clientAccountId: string
		/** AccountNumber is the bank account number. */
		accountNumber: string
		/** AccountName is the bank account holder name. */
		accountName: string
		/** AccountCurrency is the currency of the bank account. */
		accountCurrency: string
		/** AccountType is the type of bank account. */
		accountType: string
		/** BankName is the display name of the bank. */
		bankName: string
		/** BankBic is the bank BIC code. */
		bankBic: string
		/** ReferenceNumber is the reference number associated with the bank account. */
		referenceNumber: string
		/** ImageUrl is the URL of the bank logo or image. */
		imageUrl: string
		/** Status is the current status of the bank account. */
		status: string
		/** Source indicates where the bank account was created from. */
		source: string
		/** CreatedAt is the timestamp when the bank account was created. */
		createdAt: string
		/** CreatedBy is the email address or identifier of the user who created the bank account. */
		createdBy: string
		/** NoteHTML contains additional bank account notes formatted as HTML. */
		noteHTML: string
	}

	/** Client represents a client referred by the MR client. */
	export interface Client {
		/** ID is the ID of the client. */
		id: string
		/** Name is the name of the client. */
		name: string
		/** Email is the email address of the client. */
		email?: string
		/** Msisdn is the phone number of the client. */
		msisdn?: string
		/** AuthorisedPersonName is the name of the client's authorised person. */
		authorisedPersonName?: string
		/** AuthorisedPersonEmail is the email address of the client's authorised person. */
		authorisedPersonEmail?: string
		/** AuthorisedPersonMsisdn is the phone number of the client's authorised person. */
		authorisedPersonMsisdn?: string
		/** InvestorCategory is the investor category of the client. */
		investorCategory: string
		/** Type is the client type. */
		type: string
		/** ReferredBy is the referral code associated with the client. */
		referredBy: string
		/** Status is the current status of the client. */
		status: string
		/** CreatedAt is the date and time the client was created. */
		createdAt: string
	}

	/** ClientAccount represents an account belonging to a client. */
	export interface ClientAccount {
		/** ID is the ID of the account. */
		id: string
		/** Type is the account type. */
		type: string
		/** Name is the name of the account. */
		name: string
		/** Label is the display label of the account. */
		label: string
		/** Experience is the investment experience of the account. */
		experience: string
		/** ExperienceLabel is the display label of the account experience. */
		experienceLabel: string
		/** Asset is the account's base asset. */
		asset: string
		/** Status is the current status of the account. */
		status: string
		/** PortfolioValue is the current portfolio value of the account. */
		portfolioValue: number
		/** ExposurePercentage is the account's exposure percentage. */
		exposurePercentage: number
		/** PnlAmount is the account's profit or loss amount. */
		pnlAmount: number
		/** PnlPercentage is the account's profit or loss percentage. */
		pnlPercentage: number
		/** NetInflow is the net amount of funds flowing into the account. */
		netInflow: number
		/** TotalInflow is the total amount of funds flowing into the account. */
		totalInflow: number
		/** TotalOutflow is the total amount of funds flowing out of the account. */
		totalOutflow: number
		/** PendingSwitchInAmount is the amount pending to be switched into the account. */
		pendingSwitchInAmount: number
		/** PermissionOptions contains the permissions available for the account. */
		permissionOptions: PermissionOption[]
	}

	/** ClientAccountPerformance represents a single performance
	 * data point for a client portfolio account at a specific date.
	 */
	export interface ClientAccountPerformance {
		/** Date is the valuation date of the performance data point in YYYY-MM-DD format. */
		date: string
		/** IsInceptionDate reports whether the data point represents the account's inception date. */
		isInceptionDate: boolean
		/** AccountID is the unique identifier of the portfolio account. */
		accountId: string
		/** Value is the portfolio value of the account on the given date, expressed in the client's display currency. */
		value: number
	}

	/** ClientAccountPortfolioRequest represents a portfolio transaction request. */
	export interface ClientAccountPortfolioRequest {
		/** ID is the ID of the portfolio request. */
		id: string
		/** Type is the portfolio request type.
		 * Must be one of "deposit", "withdraw", "buy", or "sell".
		 */
		type: string
		/** BaseAsset is the base asset of the request. */
		baseAsset: string
		/** BaseAmount is the amount of the base asset. */
		baseAmount?: number
		/** QuoteAsset is the quote asset of the request. */
		quoteAsset: string
		/** QuoteAmount is the amount of the quote asset. */
		quoteAmount?: number
		/** RequestedAmount is the amount originally requested. */
		requestedAmount?: number
		/** FeePercentage is the fee percentage applied to the request. */
		feePercentage: number
		/** FeeAmount is the fee amount charged for the request. */
		feeAmount: number
		/** PostFeeAmount is the amount after fees are applied. */
		postFeeAmount: number
		/** CollectionBankAccount is the bank account used to collect funds for the request. */
		collectionBankAccount?: BankAccount
		/** IllustrationLabel is the display label for the request. */
		illustrationLabel: string
		/** UnitPrice is the unit price associated with the request. */
		unitPrice: number
		/** Status is the current status of the request. */
		status: string
		/** StatusDescription is the description of the request status. */
		statusDescription: string
		/** CanCancel reports whether the request can be cancelled. */
		canCancel: boolean
		/** HasConfirmationStatement reports whether a confirmation statement is available. */
		hasConfirmationStatement: boolean
		/** CreatedAt is the date and time the request was created. */
		createdAt: string
		/** NavDate is the NAV date associated with the request. */
		navDate?: string
		/** SettlementDate is the settlement date of the request. */
		settlementDate?: string
		/** ToBankBic is the BIC of the destination bank. */
		toBankBic?: string
		/** ToBankAccountName is the name of the destination bank account. */
		toBankAccountName?: string
		/** ToBankAccountNumber is the destination bank account number. */
		toBankAccountNumber?: string
		/** VoucherCode is the voucher code applied to the request. */
		voucherCode?: string
	}

	/** ClientFollowUp represents a follow-up request associated with a client. */
	export interface ClientFollowUp {
		/** ID is the ID of the follow-up request. */
		id: string
		/** ClientID is the ID of the client associated with the follow-up request. */
		clientId: string
		/** Status is the current status of the follow-up request. */
		status: string
		/** ExpiryDate is the date on which the follow-up request expires. */
		expiryDate: string
		/** Remark is the general remark associated with the follow-up request. */
		remark: string
		/** CreatedAt is the date and time the follow-up request was created. */
		createdAt: string
		/** CompletedAt is the date and time the follow-up request was completed. */
		completedAt: string
		/** CancelledAt is the date and time the follow-up request was cancelled. */
		cancelledAt: string
		/** Fields contains the client fields associated with the follow-up request. */
		fields: ClientFollowUpField[]
	}

	/** ClientFollowUpField represents a client field associated with a follow-up request. */
	export interface ClientFollowUpField {
		/** Field is the name of the field requiring a follow-up. */
		field: string
		/** Remark provides details or instructions for the field. */
		remark: string
		/** ExistingValue is the value of the field when the follow-up request was created. */
		existingValue: string
		/** NewValue is the value submitted in response to the follow-up. */
		newValue?: string
		/** UpdatedAt is the date and time the field was updated. */
		updatedAt?: string
	}

	/** Consent represents a consent item required for a client request. */
	export interface Consent {
		/** Name is the consent identifier. */
		name: string
		/** Label is the display label of the consent. */
		label: string
	}

	/** CreateAccountInput is the input for creating a new client account. */
	export interface CreateAccountInput {
		/** ClientID is the ID of the client for whom the account is being created.
		 *
		 * Required.
		 */
		clientId: string
		/** Name is the display name of the account.
		 *
		 * Required.
		 */
		name: string
		/** Assets is the list of portfolio assets. */
		assets?: PortfolioAsset[]
		/** Code is the code for the portfolio. */
		code?: string
	}

	/** CreateAccountOutput is the response after creating a client account. */
	export interface CreateAccountOutput {
		/** AccountID is the newly created account ID. */
		accountId: string
	}

	/** CreateClientBankAccountsInput is the input for creating client bank accounts. */
	export interface CreateClientBankAccountsInput {
		/** ClientID is the ID of the client who owns the bank accounts.
		 *
		 * Required.
		 */
		clientId: string
		/** BankAccounts is the list of bank accounts to register.
		 *
		 * Required.
		 */
		bankAccounts: BankAccount[]
	}

	/** CreateClientBankAccountsOutput is the response after creating client bank accounts. */
	export interface CreateClientBankAccountsOutput {
	}

	/** CreateClientDocumentFromUrlInput is the input for creating
	 * client onboarding documents by downloading files from one-time links.
	 *
	 * Malaysian clients must provide both FrontNricUrl and BackNricUrl.
	 * Non-Malaysian clients must provide PassportUrl.
	 */
	export interface CreateClientDocumentFromUrlInput {
		/** ClientID is the ID of the client who owns the onboarding documents.
		 *
		 * Required.
		 */
		clientId: string
		/** FrontNricUrl is the one-time download URL for the front side of the client's NRIC.
		 *
		 * [conditional] Required only if the client's nationality is "malaysia".
		 */
		frontNricUrl?: string
		/** BackNricUrl is the one-time download URL for the back side of the client's NRIC.
		 *
		 * [conditional] Required only if the client's nationality is "malaysia".
		 */
		backNricUrl?: string
		/** PassportUrl is the one-time download URL for the client's passport document.
		 *
		 * [conditional] Required only if the client's nationality is not "malaysia".
		 */
		passportUrl?: string
		/** SelfieUrl is the one-time download URL for the client's selfie image.
		 *
		 * Required.
		 */
		selfieUrl: string
	}

	/** CreateClientDocumentFromUrlOutput is the response after
	 * successfully creating client onboarding documents from one-time links.
	 */
	export interface CreateClientDocumentFromUrlOutput {
	}

	/** CreateDepositRequestInput is the input for creating a portfolio deposit request. */
	export interface CreateDepositRequestInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the account.
		 *
		 * Required.
		 */
		accountId: string
		/** Amount is the deposit amount.
		 *
		 * Required. Must be greater than 0.
		 */
		amount: number
		/** Consents contains client consent flags for the request. */
		consents: Record<string, boolean>
		/** VoucherCode is the promotional voucher code used to reduce the subscription fee. */
		voucherCode: string
		/** DuitnowBankCode is the DuitNow bank code used for the deposit payment. */
		duitnowBankCode: string
	}

	/** CreateDepositRequestOutput is the response after creating a portfolio deposit request. */
	export interface CreateDepositRequestOutput {
		/** RequestID is the newly created request ID. */
		requestId: string
		/** DuitnowPaymentUrl is the redirect URL for completing the DuitNow payment. */
		duitnowPaymentUrl: string
	}

	/** CreateDuitnowPaymentInput is the input for creating a DuitNow payment. */
	export interface CreateDuitnowPaymentInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the account.
		 *
		 * Required.
		 */
		accountId: string
		/** RequestID is the ID of the deposit request to pay for.
		 *
		 * Required.
		 */
		requestId: string
		/** BankCode is the DuitNow bank code.
		 *
		 * Required.
		 */
		bankCode: string
	}

	/** CreateDuitnowPaymentOutput contains the DuitNow payment redirect URL. */
	export interface CreateDuitnowPaymentOutput {
		/** ReferenceID is the reference ID used to identify the DuitNow payment. */
		referenceId: string
		/** Url is the redirect URL for completing the DuitNow payment. */
		url: string
	}

	/** CreateIndividualClientInput is the input for creating an individual client. */
	export interface CreateIndividualClientInput {
		/** Name is the full name of the client as stated in official documents.
		 *
		 * Required.
		 */
		name: string
		/** Email is the email address of the client.
		 *
		 * Required.
		 */
		email: string
		/** Msisdn is the phone number of the client.
		 *
		 * Required.
		 */
		msisdn: string
		/** NricNo is the Malaysian NRIC number of the client.
		 *
		 * [conditional] Required only if the client's nationality is "malaysia".
		 */
		nricNo?: string
		/** PassportNo is the passport number of the client.
		 *
		 * [conditional] Required only if the client's nationality is not "malaysia".
		 */
		passportNo?: string
		/** Nationality is the nationality of the client.
		 *
		 * Required.
		 */
		nationality: string
		/** DateOfBirth is the date of birth of the client.
		 *
		 * [conditional] Required only if the client's nationality is not "malaysia".
		 */
		dateOfBirth?: string
		/** Gender is the gender of the client.
		 *
		 * [conditional] Required only if the client's nationality is not "malaysia".
		 */
		gender?: string
		/** PermanentAddressLine1 is the first line of the client's permanent address.
		 *
		 * Required.
		 */
		permanentAddressLine1: string
		/** PermanentAddressLine2 is the second line of the client's permanent address. */
		permanentAddressLine2?: string
		/** PermanentAddressPostcode is the postcode of the client's permanent address.
		 *
		 * Required.
		 */
		permanentAddressPostcode: string
		/** PermanentAddressCity is the city of the client's permanent address.
		 *
		 * Required.
		 */
		permanentAddressCity: string
		/** PermanentAddressState is the state of the client's permanent address.
		 *
		 * Required.
		 */
		permanentAddressState: string
		/** PermanentAddressCountry is the country of the client's permanent address.
		 *
		 * Required.
		 */
		permanentAddressCountry: string
		/** CorrespondenceAddressLine1 is the first line of the client's correspondence address.
		 *
		 * Required.
		 */
		correspondenceAddressLine1: string
		/** CorrespondenceAddressLine2 is the second line of the client's correspondence address. */
		correspondenceAddressLine2?: string
		/** CorrespondenceAddressPostcode is the postcode of the client's correspondence address.
		 *
		 * Required.
		 */
		correspondenceAddressPostcode: string
		/** CorrespondenceAddressCity is the city of the client's correspondence address.
		 *
		 * Required.
		 */
		correspondenceAddressCity: string
		/** CorrespondenceAddressState is the state of the client's correspondence address.
		 *
		 * Required.
		 */
		correspondenceAddressState: string
		/** CorrespondenceAddressCountry is the country of the client's correspondence address.
		 *
		 * Required.
		 */
		correspondenceAddressCountry: string
		/** Ethnicity specifies the client's ethnicity.
		 *
		 * Required.
		 */
		ethnicity?: string
		/** OtherEthnicity specifies the client's ethnicity when Ethnicity is "other".
		 *
		 * [conditional] Required only if Ethnicity is "other".
		 */
		otherEthnicity?: string
		/** DomesticRinggitBorrowing specifies the client's domestic ringgit borrowing status.
		 *
		 * Required.
		 */
		domesticRinggitBorrowing?: string
		/** TaxResidency specifies the client's tax residency status.
		 *
		 * Required.
		 */
		taxResidency?: string
		/** TaxResidencyDetails specifies additional tax residency records for the client.
		 *
		 * [conditional] Required only if TaxResidency is "multiple" or "nonMalaysia".
		 */
		taxResidencyDetails: TaxResidencyDetail[]
		/** EmploymentType specifies the client's employment type.
		 *
		 * Required.
		 */
		employmentType: string
		/** CompanyName is the client's company name.
		 *
		 * [conditional] Required for all employment types except "housewife" and "student".
		 */
		companyName?: string
		/** Designation is the client's job designation.
		 *
		 * [conditional] Required for all employment types except "housewife" and "student".
		 */
		designation?: string
		/** NatureOfBusiness specifies the nature of the client's business.
		 *
		 * [conditional] Required for all employment types except "housewife" and "student".
		 */
		natureOfBusiness?: string
		/** OtherNatureOfBusiness specifies the nature of business when
		 * NatureOfBusiness is "other".
		 *
		 * [conditional] Required only if NatureOfBusiness is "other".
		 */
		otherNatureOfBusiness?: string
		/** SourceOfWealth specifies the client's sources of wealth.
		 *
		 * Required.
		 */
		sourceOfWealth: string[]
		/** OtherSourceOfWealth specifies the source of wealth when SourceOfWealth
		 * contains "other".
		 *
		 * [conditional] Required only if SourceOfWealth contains "other".
		 */
		otherSourceOfWealth?: string
		/** AnnualIncome specifies the client's annual income range.
		 *
		 * [conditional] Required for all employment types except "housewife" and "student".
		 */
		annualIncome?: string
		/** PurposeOfInvestment specifies the client's purpose for making the investment.
		 *
		 * Required.
		 */
		purposeOfInvestment?: string
		/** ApplicantIsPep specifies whether the applicant is a politically exposed person.
		 *
		 * Required.
		 */
		applicantIsPep: string
		/** PepCountry is the country associated with the client's politically exposed person status.
		 *
		 * [conditional] Required only if ApplicantIsPep is "yes".
		 */
		pepCountry?: string
		/** PepPosition is the position held by the client as a politically exposed person.
		 *
		 * [conditional] Required only if ApplicantIsPep is "yes".
		 */
		pepPosition?: string
		/** PepOrganisation is the organisation associated with the client as a politically exposed person.
		 *
		 * [conditional] Required only if ApplicantIsPep is "yes".
		 */
		pepOrganisation?: string
		/** ApplicantInRelationWithPep specifies whether the applicant is related to
		 * a politically exposed person.
		 *
		 * Required.
		 */
		applicantInRelationWithPep: string
		/** RelatedPepName is the name of the related politically exposed person.
		 *
		 * [conditional] Required only if ApplicantInRelationWithPep is "yes".
		 */
		relatedPepName?: string
		/** RelatedPepCountry is the country associated with the related politically exposed person.
		 *
		 * [conditional] Required only if ApplicantInRelationWithPep is "yes".
		 */
		relatedPepCountry?: string
		/** RelatedPepPosition is the position held by the related politically exposed person.
		 *
		 * [conditional] Required only if ApplicantInRelationWithPep is "yes".
		 */
		relatedPepPosition?: string
		/** RelatedPepOrganisation is the organisation associated with the related
		 * politically exposed person.
		 *
		 * [conditional] Required only if ApplicantInRelationWithPep is "yes".
		 */
		relatedPepOrganisation?: string
		/** RelatedPEPRelationshipWithApplicant specifies the applicant's relationship
		 * with the politically exposed person.
		 *
		 * [conditional] Required only if ApplicantInRelationWithPep is "yes".
		 */
		relatedPepRelationshipWithApplicant?: string
		/** RelatedPepFinancialRelationship specifies the applicant's financial
		 * relationship with the related politically exposed person.
		 *
		 * [conditional] Required only if ApplicantInRelationWithPep is "yes".
		 */
		relatedPepFinancialRelationship?: string
		/** USPerson specifies whether the client is a US person.
		 *
		 * Required.
		 */
		usPerson: string
		/** SuitabilityAssessment contains the client's risk profile assessment details.
		 * Providing this field allows the client and suitability assessment to be created in a
		 * single request without calling the CreateSuitabilityAssessment API separately.
		 */
		suitabilityAssessment?: SuitabilityAssessment
	}

	/** CreateIndividualClientOutput is the response after creating or retrieving an individual client. */
	export interface CreateIndividualClientOutput {
		/** ClientID is the ID of the created or existing client. */
		clientId: string
		/** AlreadyExist reports whether the client already exists in Halogen. */
		alreadyExist: boolean
		/** Status is the status of the client. Value can be one of "pending", "active", "rejected" or "withdrawn". */
		status: string
	}

	/** CreateRequestCancellationInput is the input for cancelling a portfolio request. */
	export interface CreateRequestCancellationInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the account.
		 *
		 * Required.
		 */
		accountId: string
		/** RequestID is the ID of the request to cancel.
		 *
		 * Required.
		 */
		requestId: string
	}

	/** CreateRequestCancellationOutput is the response after cancelling a portfolio request. */
	export interface CreateRequestCancellationOutput {
		/** RequestID is the newly created request ID. */
		requestId: string
	}

	/** CreateSettlementBatchInput is the input for creating a settlement batch. */
	export interface CreateSettlementBatchInput {
	}

	/** CreateSettlementBatchOutput is the response after successfully creating a
	 * settlement batch.
	 */
	export interface CreateSettlementBatchOutput {
		/** BatchID is the ID of the newly created settlement batch. */
		batchId: string
	}

	/** CreateSettlementBatchRequest represents a request to be added to a settlement batch. */
	export interface CreateSettlementBatchRequest {
		/** RequestID is the ID of the client deposit request.
		 *
		 * Required.
		 */
		requestId: string
		/** ClientID is the ID of the client associated with the request.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the client account associated with the request.
		 *
		 * Required.
		 */
		accountId: string
		/** Amount is the amount of the request.
		 *
		 * Required.
		 */
		amount: number
	}

	/** CreateSettlementBatchRequestsInput is the input for adding requests to a
	 * settlement batch.
	 */
	export interface CreateSettlementBatchRequestsInput {
		/** BatchID is the ID of the settlement batch.
		 *
		 * Required.
		 */
		batchId: string
		/** Requests is the list of requests to add to the settlement batch.
		 *
		 * Required.
		 */
		requests: CreateSettlementBatchRequest[]
	}

	/** CreateSettlementBatchRequestsOutput is the response after successfully
	 * adding requests to a settlement batch.
	 */
	export interface CreateSettlementBatchRequestsOutput {
	}

	/** CreateSuitabilityAssessmentInput is the input for creating a suitability assessment. */
	export interface CreateSuitabilityAssessmentInput {
		/** ClientID is the ID of the client who owns the assessment.
		 *
		 * Required.
		 */
		clientId: string
		/** SuitabilityAssessment is the assessment payload to create.
		 *
		 * Required.
		 */
		suitabilityAssessment?: SuitabilityAssessment
	}

	/** CreateSuitabilityAssessmentOutput is the response after creating a suitability assessment. */
	export interface CreateSuitabilityAssessmentOutput {
		/** SuitabilityAssessmentID is the newly created suitability assessment ID. */
		suitabilityAssessmentId: string
	}

	/** CreateWithdrawalRequestInput is the input for creating a portfolio withdrawal request. */
	export interface CreateWithdrawalRequestInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the account.
		 *
		 * Required.
		 */
		accountId: string
		/** Amount is the withdrawal amount.
		 *
		 * Required. Must be greater than 0.
		 */
		amount: number
		/** ToBankAccountNumber is the destination bank account number.
		 *
		 * Required.
		 */
		toBankAccountNumber: string
	}

	/** CreateWithdrawalRequestOutput is the response after creating a portfolio withdrawal request. */
	export interface CreateWithdrawalRequestOutput {
		/** RequestID is the newly created request ID. */
		requestId: string
	}

	/** DuitNowBank represents a bank available for DuitNow payments. */
	export interface DuitNowBank {
		/** Code is the DuitNow bank code. */
		code: string
		/** Name is the display name of the bank. */
		name: string
		/** Url is the bank's DuitNow payment URL. */
		url: string
		/** ImageUrl is the URL of the bank's image. */
		imageUrl: string
	}

	/** GetClientAccountPortfolioAllocationPerformanceInput is the input for retrieving allocation performance. */
	export interface GetClientAccountPortfolioAllocationPerformanceInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the account.
		 *
		 * Required.
		 */
		accountId: string
		/** Asset is the asset to retrieve performance for.
		 *
		 * Required.
		 */
		asset: string
		/** Timeframe specifies the historical range.
		 * Must be one of "3M", "6M", "1Y", "YTD", or "MAX".
		 *
		 * Required.
		 */
		timeframe: string
		/** Interval specifies the data granularity.
		 * Must be one of "day", "week", or "month".
		 *
		 * Required.
		 */
		interval: string
	}

	/** GetClientAccountPortfolioAllocationPerformanceOutput contains allocation performance data. */
	export interface GetClientAccountPortfolioAllocationPerformanceOutput {
		/** Performance is the list of allocation performance data points. */
		performance: PortfolioAllocationPerformance[]
	}

	/** GetClientAccountStatementInput is the input for retrieving a client account statement. */
	export interface GetClientAccountStatementInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the account.
		 *
		 * Required.
		 */
		accountId: string
		/** Month is the statement month in mm format, for example "01" for January or "12" for December.
		 *
		 * Required.
		 */
		month: string
		/** Year is the statement year in yyyy format, for example "2026".
		 *
		 * Required.
		 */
		year: string
	}

	/** GetClientAccountStatementOutput contains the generated client account statement. */
	export interface GetClientAccountStatementOutput {
		/** Filename is the generated PDF statement filename. */
		filename: string
		/** Bytes contains the complete PDF file contents.
		 * Decode the value from Base64 to obtain the original PDF bytes.
		 */
		bytes: string
	}

	/** GetPortfolioInput is the input for retrieving a portfolio. */
	export interface GetPortfolioInput {
		/** ID is the ID of the portfolio template.
		 *
		 * Required.
		 */
		id: string
	}

	/** GetPortfolioOutput contains the requested portfolio. */
	export interface GetPortfolioOutput {
		/** Portfolio is the requested portfolio. */
		portfolio: Portfolio
	}

	/** GetSettlementBatchInput represents the input for retrieving a settlement batch. */
	export interface GetSettlementBatchInput {
		/** BatchID is the ID of the settlement batch to retrieve. */
		batchId: string
	}

	/** GetSettlementBatchOutput represents the output of retrieving a settlement batch. */
	export interface GetSettlementBatchOutput {
		/** Batch is the requested settlement batch. */
		batch: SettlementBatch
	}

	/** GetWebhookEventInput is the input for retrieving a webhook event. */
	export interface GetWebhookEventInput {
		/** NotificationID is the unique identifier of the webhook event.
		 *
		 * Required.
		 */
		notificationId: string
	}

	/** GetWebhookEventOutput is the response containing the webhook event. */
	export interface GetWebhookEventOutput {
		/** The webhook event associated with the notification. */
		event: PartnerWebhookEvent
	}

	/** ListBanksInput is the input for listing available banks. */
	export interface ListBanksInput {
	}

	/** ListBanksOutput contains the list of available banks. */
	export interface ListBanksOutput {
		/** Banks is the list of available banks. */
		banks: Bank[]
	}

	/** ListClientAccountPerformanceInput is the input for listing account performance. */
	export interface ListClientAccountPerformanceInput {
		/** ClientID is the ID of the client whose account performance is being listed.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountIDs filters for specific accounts.
		 *
		 * Required.
		 */
		accountIds: string[]
		/** Timeframe specifies the historical range.
		 * Must be one of "3M", "6M", "1Y", "YTD", or "MAX".
		 *
		 * Required.
		 */
		timeframe: string
		/** Interval specifies the data granularity.
		 * Must be one of "day", "week", or "month".
		 *
		 * Required.
		 */
		interval: string
	}

	/** ListClientAccountPerformanceOutput contains the performance data. */
	export interface ListClientAccountPerformanceOutput {
		/** Performance is the list of performance data points. */
		performance: ClientAccountPerformance[]
	}

	/** ListClientAccountPortfolioAllocationsInput is the input for listing portfolio allocations. */
	export interface ListClientAccountPortfolioAllocationsInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the account.
		 *
		 * Required.
		 */
		accountId: string
		/** ToDate filters allocations as of this date.
		 * If omitted, the latest available allocations are returned.
		 */
		toDate?: string
	}

	/** ListClientAccountPortfolioAllocationsOutput contains portfolio allocation information. */
	export interface ListClientAccountPortfolioAllocationsOutput {
		/** CanUpdateAllocations reports whether the portfolio allocations are editable. */
		canUpdateAllocations: boolean
		/** Allocations contains the list of portfolio allocations. */
		allocations: Allocation[]
	}

	/** ListClientAccountPortfolioRequestsInput is the input for listing portfolio transaction requests. */
	export interface ListClientAccountPortfolioRequestsInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the account.
		 *
		 * Required.
		 */
		accountId: string
		/** RequestID filters the result to a single request. */
		requestId?: string
		/** Types filters by request types. */
		types?: string[]
		/** Statuses filters by request statuses. */
		statuses?: string[]
		/** BaseAssets filters by base asset. */
		baseAssets?: string[]
		/** FromDate filters requests created on or after this date in yyyy-mm-dd format. */
		fromDate?: string
		/** ToDate filters requests created on or before this date in yyyy-mm-dd format. */
		toDate?: string
		/** Limit specifies the maximum number of requests returned. */
		limit?: number
		/** Offset specifies the pagination offset. */
		offset?: number
		/** PollForCompletedPayment reports whether payment completion should be polled before returning. */
		pollForCompletedPayment: boolean
	}

	/** ListClientAccountPortfolioRequestsOutput contains portfolio transaction requests. */
	export interface ListClientAccountPortfolioRequestsOutput {
		/** Requests is the list of portfolio transaction requests. */
		requests: ClientAccountPortfolioRequest[]
	}

	/** ListClientAccountsInput contains parameters for filtering the list of client accounts. */
	export interface ListClientAccountsInput {
		/** ClientID is the ID of the client whose accounts are being listed.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountIDs filters the list of returned accounts.
		 * If not set, all accounts associated with the client are returned.
		 */
		accountIds: string[]
		/** Status filters accounts by status.
		 * Must be one of "active" or "archived".
		 */
		status?: string
	}

	/** ListClientAccountsOutput contains the list of client accounts and summary data. */
	export interface ListClientAccountsOutput {
		/** Amount is the total value of all returned accounts. */
		amount: number
		/** Asset specifies the Amount's asset. */
		asset: string
		/** CanCreateAccount reports whether the requester can create a new account under the client. */
		canCreateAccount: boolean
		/** Accounts is the list of accounts the client has access to. Filter may apply using AccountIDs in the input. */
		accounts: ClientAccount[]
	}

	/** ListClientBankAccountsInput is the input for listing bank accounts. */
	export interface ListClientBankAccountsInput {
		/** ClientID is the ID of the client whose bank accounts are being listed.
		 *
		 * Required.
		 */
		clientId: string
	}

	/** ListClientBankAccountsOutput contains the list of registered bank accounts. */
	export interface ListClientBankAccountsOutput {
		/** BankAccounts is the list of bank accounts. */
		bankAccounts: BankAccount[]
	}

	/** ListClientFollowUpsInput is the input for listing client follow-up requests. */
	export interface ListClientFollowUpsInput {
		/** ClientID is the ID of the client whose follow-up requests are being listed.
		 *
		 * Required.
		 */
		clientId: string
		/** Status filters follow-up requests by status.
		 * Must be one of "pending", "completed", or "cancelled".
		 * If omitted, follow-up requests of all statuses are returned.
		 *
		 * Optional.
		 */
		status?: string
	}

	/** ListClientFollowUpsOutput contains the client's follow-up requests. */
	export interface ListClientFollowUpsOutput {
		/** ClientFollowUps is the list of follow-up requests associated with the client. */
		clientFollowUps: ClientFollowUp[]
	}

	/** ListClientsInput contains parameters for filtering and paginating clients referred by an MR client. */
	export interface ListClientsInput {
		/** ExactMatchCode reports whether only clients with the exact MR referral code should be returned.
		 * If false, clients with referral codes prefixed by the MR referral code may also be returned.
		 */
		exactMatchCode: boolean
		/** ToDate filters clients created on or before this date in yyyy-mm-dd format. */
		toDate?: string
		/** ClientType filters clients by type.
		 * Must be one of "individual" or "corporate".
		 */
		clientType?: string
		/** Status filters clients by status.
		 * Must be one of "active", "pending", "rejected", "withdrawn", or "followup".
		 */
		status?: string
		/** Limit specifies the maximum number of clients returned.
		 * Defaults to 10.
		 */
		limit?: number
		/** Offset specifies the pagination offset.
		 * Defaults to 0. Must be a multiple of Limit.
		 */
		offset?: number
	}

	/** ListClientsOutput contains the list of referred clients and total count. */
	export interface ListClientsOutput {
		/** Total is the total number of clients matching the filters. */
		total: number
		/** Clients is the list of referred clients. */
		clients: Client[]
	}

	/** ListDepositConsentsInput is the input for listing deposit consents. */
	export interface ListDepositConsentsInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the account.
		 *
		 * Required.
		 */
		accountId: string
	}

	/** ListDepositConsentsOutput contains the list of deposit consents. */
	export interface ListDepositConsentsOutput {
		/** Consents is the list of consent items required before creating a deposit request. */
		consents: Consent[]
	}

	/** ListDuitnowBanksInput is the input for listing available DuitNow banks. */
	export interface ListDuitnowBanksInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the account.
		 *
		 * Required.
		 */
		accountId: string
	}

	/** ListDuitnowBanksOutput contains the list of available DuitNow banks. */
	export interface ListDuitnowBanksOutput {
		/** Banks is the list of supported DuitNow banks. */
		banks: DuitNowBank[]
	}

	export interface ListNatureOfBusinessesInput {
	}

	/** ListNatureOfBusinessesOutput contains the list of nature of business. */
	export interface ListNatureOfBusinessesOutput {
		/** Natures is the list of nature of businesses available when creating an individual client. */
		natures: NatureOfBusiness[]
	}

	/** ListPortfolioAssetsInput is the input for listing portfolio assets. */
	export interface ListPortfolioAssetsInput {
	}

	/** ListPortfolioAssetsOutput contains the list of portfolio assets. */
	export interface ListPortfolioAssetsOutput {
		/** Assets is the list of portfolio assets available to the client. */
		assets: PortfolioAsset[]
	}

	export interface ListPortfolioFeesInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** PortfolioCode is the unique code of the portfolio.
		 *
		 * Required.
		 */
		portfolioCode: string
	}

	export interface ListPortfolioFeesOutput {
		/** ManagementFeePercentage is the annual management fee charged for the portfolio. */
		managementFeePercentage: number
		/** SubscriptionFeePercentage is the fee charged on new investments. */
		subscriptionFeePercentage: number
		/** CustodianFeePercentage is the annual custodian fee charged for the portfolio. */
		custodianFeePercentage: number
	}

	/** ListPortfolioLimitsInput is the input for listing portfolio transaction limits. */
	export interface ListPortfolioLimitsInput {
		/** ClientID is the ID of the client who owns the account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the account.
		 *
		 * Required.
		 */
		accountId: string
	}

	/** ListPortfolioLimitsOutput contains the deposit and withdrawal limits for a portfolio. */
	export interface ListPortfolioLimitsOutput {
		/** Asset is the asset used for the limit amounts. */
		asset: string
		/** MinimumDepositAmount is the minimum deposit amount. */
		minimumDepositAmount: number
		/** MaximumDepositAmount is the maximum deposit amount. */
		maximumDepositAmount: number
		/** MinimumWithdrawalAmount is the minimum withdrawal amount. */
		minimumWithdrawalAmount: number
		/** MaximumWithdrawalAmount is the maximum withdrawal amount. */
		maximumWithdrawalAmount: number
	}

	/** ListPortfoliosInput is the input for listing portfolios. */
	export interface ListPortfoliosInput {
	}

	/** ListPortfoliosOutput contains the list of portfolios. */
	export interface ListPortfoliosOutput {
		/** Portfolios is the list of portfolios available to the client. */
		portfolios: Portfolio[]
	}

	/** ListSettlementBatchRequestsInput is the input for listing settlement batch requests. */
	export interface ListSettlementBatchRequestsInput {
		/** BatchID is the ID of the settlement batch to retrieve requests for.
		 *
		 * Required.
		 */
		batchId: string
		/** Limit is the maximum number of settlement batch requests to return.
		 * Defaults to 200 when omitted or set to 0.
		 */
		limit: number
		/** Offset is the number of settlement batch requests to skip before returning results.
		 * Defaults to 0 and must be a multiple of Limit.
		 */
		offset: number
	}

	/** ListSettlementBatchRequestsOutput contains the settlement batch requests. */
	export interface ListSettlementBatchRequestsOutput {
		/** TotalCount is the total number of settlement batch requests. */
		totalCount: number
		/** Requests is the list of requests included in the settlement batches. */
		requests: SettlementBatchRequest[]
	}

	/** ListSettlementBatchesInput is the input for listing settlement batches. */
	export interface ListSettlementBatchesInput {
		/** Limit is the maximum number of settlement batches to return.
		 * Defaults to 200 when omitted or set to 0.
		 */
		limit: number
		/** Offset is the number of settlement batches to skip before returning results.
		 * Defaults to 0 and must be a multiple of Limit.
		 */
		offset: number
	}

	/** ListSettlementBatchesOutput contains the settlement batches. */
	export interface ListSettlementBatchesOutput {
		/** TotalCount is the total number of settlement batch requests. */
		totalCount: number
		/** Batches is the list of settlement batches. */
		batches: SettlementBatch[]
	}

	/** ListWebhookEventsInput is the input for listing webhook events. */
	export interface ListWebhookEventsInput {
		/** NotificationTypes filters events by one or more notification types.
		 *
		 * Optional.
		 */
		notificationTypes: string[]
		/** StatusCodes filters events by one or more latest delivery status codes.
		 *
		 * Optional.
		 */
		statusCodes: number[]
		/** Limit is the maximum number of events to return.
		 * Defaults to 20, maximum 100.
		 *
		 * Optional.
		 */
		limit: number
		/** Cursor is the pagination cursor returned by the previous request.
		 * Pass nextCursor to retrieve the next page of events.
		 *
		 * Optional.
		 */
		cursor: string
		/** From filters events created at or after the specified date and time.
		 * Must be in RFC 3339 format with second-level precision.
		 *
		 * Optional.
		 */
		from: string
		/** To filters events created at or before the specified date and time.
		 * Must be in RFC 3339 format with second-level precision.
		 * Includes all events created within the specified second.
		 *
		 * Optional.
		 */
		to: string
	}

	/** ListWebhookEventsOutput is the response containing a list of webhook events. */
	export interface ListWebhookEventsOutput {
		/** Events contains the webhook events, ordered from newest to oldest. */
		events: PartnerWebhookEvent[]
		/** NextCursor is the pagination cursor for retrieving the next page.
		 * Pass this value as cursor in the next request, keeping the same filters.
		 * Empty if there are no more events.
		 */
		nextCursor: string
	}

	/** NatureOfBusiness represents an available nature of business option. */
	export interface NatureOfBusiness {
		/** ID is the ID of the nature of business. */
		id: string
		/** Label is the display label of the nature of business. */
		label: string
	}

	/** PartnerWebhookDeliveryAttempt represents a webhook delivery attempt. */
	export interface PartnerWebhookDeliveryAttempt {
		/** The time at which the delivery was attempted, in RFC 3339 Nano format. */
		attemptedAt: string
		/** The HTTP status code returned by the webhook endpoint. */
		statusCode: number
		/** The response body returned by the webhook endpoint. */
		responseBody: string
		/** Whether this delivery attempt was manually requested. */
		manualResend: boolean
	}

	/** PartnerWebhookEvent represents a webhook notification and its delivery history. */
	export interface PartnerWebhookEvent {
		/** The unique identifier of the notification. */
		notificationId: string
		/** The type of webhook notification. */
		notificationType: string
		/** The time at which the notification was created. */
		createdAt: string
		/** The event-specific payload associated with the notification. */
		data: Record<string, any>
		/** The delivery attempts made for the webhook notification. */
		deliveryAttempts: PartnerWebhookDeliveryAttempt[]
	}

	/** PermissionOption represents a permission available for a client account. */
	export interface PermissionOption {
		/** Value is the permission value. */
		value: string
		/** Label is the display label of the permission. */
		label: string
	}

	/** Portfolio represents an investment portfolio and whether it should be recommended for a client. */
	export interface Portfolio {
		/** ID of the portfolio template */
		id: string
		/** Unique code of the portfolio. */
		code: string
		/** Name of the portfolio. */
		name: string
		/** ShortName of the portfolio. */
		shortName: string
		/** Relative order of the portfolio within a group. */
		rank: number
		/** Indicates if the portfolio is recommended based on suitability assessment. */
		shouldRecommend: boolean
		/** Group or category of the portfolio. */
		group: string
		/** Short description of the portfolio. */
		description: string
		/** Expected return of the portfolio. */
		targetedReturns: number
		/** Currency in which the portfolio is denominated. */
		baseCurrency: string
		/** Risk level of the portfolio. */
		riskLabel: string
		/** Risk score of the portfolio. */
		riskScore: number
		/** Brief description of the portfolio’s risk. */
		riskDescription: string
		/** Fee charged for managing the portfolio. */
		managementFeePercentage: number
		/** Fee charged for custody the portfolio. */
		custodianFeePercentage: number
		/** Sales charge */
		subscriptionFeePercentage: number
		/** IconUrl refers to the icon of the protfolio */
		iconUrl: string
		/** IsFeatured reports whether the portfolio is featured */
		isFeatured: boolean
		/** MinimumInitialInvestment is the minimum amount required for the first investment. */
		minimumInitialInvestment: number
		/** MinimumAdditionalInvestment is the minimum amount required for each subsequent investment. */
		minimumAdditionalInvestment: number
		/** MinimumRedemptionAmount is the minimum amount that can be redeemed in a single request. */
		minimumRedemptionAmount: number
		/** List of assets and their allocations. */
		allocations: PortfolioAsset[]
	}

	/** PortfolioAllocationPerformance represents a performance data point for a portfolio allocation. */
	export interface PortfolioAllocationPerformance {
		/** Date is the valuation date of the performance data point. */
		date: string
		/** IsInceptionDate reports whether the data point represents the allocation's inception date. */
		isInceptionDate: boolean
		/** Units is the number of units held on the given date. */
		units: number
		/** Asset is the asset associated with the allocation. */
		asset: string
		/** Value is the value of the allocation on the given date. */
		value: number
	}

	/** PortfolioAsset represents an individual asset within a portfolio. */
	export interface PortfolioAsset {
		/** ID is the unique identifier of the asset. */
		id: string
		/** Code is the code used to identify the asset. */
		code: string
		/** Name is the name of the asset. */
		name: string
		/** Title is the primary display text of the asset. */
		title: string
		/** Subtitle is the secondary display text of the asset. */
		subtitle: string
		/** Objective describes the investment objective or purpose of the asset. */
		objective: string
		/** FundProvider is the name of the provider or manager of the fund. */
		fundProvider: string
		/** ImageUrl is the URL of the image representing the asset. */
		imageUrl: string
		/** Type specifies the type of asset. */
		type: string
		/** ShariahCompliant indicates whether the asset complies with Shariah investment principles. */
		shariahCompliant: boolean
		/** HexColor is the hexadecimal color code used to represent the asset. */
		hexColor: string
		/** Group is the group or category the asset belongs to. */
		group: string
		/** GroupHexColor is the hexadecimal color code used to represent the asset group. */
		groupHexColor: string
		/** ExposurePercentage specifies the target exposure percentage of the asset within the portfolio. */
		exposurePercentage: number
		/** MinimumExposurePercentage specifies the minimum allowed exposure percentage of the asset within the portfolio. */
		minimumExposurePercentage: number
		/** RiskScore specifies the numerical risk score assigned to the asset. */
		riskScore: number
		/** RiskLabel specifies the risk label assigned to the asset. */
		riskLabel: string
		/** ListingDate specifies the date the asset was listed or made available. */
		listingDate: string
		/** ExternalURL is the URL to an external page containing additional information about the asset. */
		externalUrl: string
	}

	/** SettlementBatch represents a settlement batch. */
	export interface SettlementBatch {
		/** ID is the ID of the settlement batch. */
		id: string
		/** Status is the current status of the settlement batch. */
		status: string
		/** Type is the type of settlement batch. */
		type: string
		/** BankTransactionID is the ID of the bank transaction associated with the settlement batch. */
		bankTransactionId?: string
		/** TotalAmount is the total amount of all requests included in the settlement batch. */
		totalAmount: number
		/** TotalPostFeeAmount is the total post fee amount of all requests included in the settlement batch. */
		totalPostFeeAmount: number
		/** TotalRequests is the total number of requests included in the settlement batch. */
		totalRequests: number
		/** CreatedAt is the time the settlement batch was created. */
		createdAt: string
		/** CreatedBy is the ID of the user or partner that created the settlement batch. */
		createdBy: string
		/** SubmittedAt is the time the settlement batch was submitted. */
		submittedAt?: string
		/** SubmittedBy is the ID of the user or partner that submitted the settlement batch. */
		submittedBy?: string
		/** ApprovedAt is the time the settlement batch was approved. */
		approvedAt?: string
		/** ApprovedBy is the ID of the user or partner that approved the settlement batch. */
		approvedBy?: string
		/** CancelledAt is the time the settlement batch was cancelled. */
		cancelledAt?: string
		/** CancelledBy is the ID of the user or partner that cancelled the settlement batch. */
		cancelledBy?: string
	}

	/** SettlementBatchRequest represents a client request included in a settlement batch. */
	export interface SettlementBatchRequest {
		/** BatchID is the ID of the settlement batch containing the request. */
		batchId: string
		/** RequestID is the ID of the client deposit request. */
		requestId: string
		/** ClientID is the ID of the client associated with the request. */
		clientId: string
		/** AccountID is the ID of the client account associated with the request. */
		accountId: string
		/** Amount is the amount of the request. */
		amount: number
		/** PostFeeAmount is the amount after applicable fees are deducted. */
		postFeeAmount: number
		/** CreatedAt is the time the request was added to the settlement batch. */
		createdAt: string
		/** CreatedBy is the ID of the user or partner that added the request to the settlement batch. */
		createdBy: string
	}

	/** SimulateClientFollowUpInput is the input for simulating a client follow-up request. */
	export interface SimulateClientFollowUpInput {
		/** ClientID is the ID of the client for whom the follow-up request is simulated.
		 *
		 * Required.
		 */
		clientId: string
	}

	/** SimulateClientFollowUpOutput contains the simulated follow-up request details. */
	export interface SimulateClientFollowUpOutput {
		/** FollowUpID is the ID of the generated follow-up request. */
		followUpId: string
	}

	/** SimulateCompleteDuitnowPaymentInput is the input for simulating the
	 * completion of a DuitNow payment.
	 */
	export interface SimulateCompleteDuitnowPaymentInput {
		/** ClientID is the ID of the client who initiated the DuitNow payment.
		 *
		 * Required.
		 */
		clientId: string
		/** ReferenceID is the DuitNow payment reference ID.
		 *
		 * Required.
		 */
		referenceId: string
	}

	/** SimulateCompleteDuitnowPaymentOutput is the response after successfully
	 * simulating the completion of a DuitNow payment.
	 */
	export interface SimulateCompleteDuitnowPaymentOutput {
		/** RedirectURL is the URL to which the client is redirected after
		 * completing the payment, if configured in the Partner Portal.
		 * Omitted if not configured.
		 */
		redirectUrl?: string
	}

	/** SimulateCreateBankTransferInput is the input for simulating the creation of
	 * a bank transfer.
	 */
	export interface SimulateCreateBankTransferInput {
		/** Amount is the bank transfer amount.
		 *
		 * Required.
		 */
		amount: number
	}

	/** SimulateCreateBankTransferOutput is the response after successfully
	 * simulating the creation of a bank transfer.
	 */
	export interface SimulateCreateBankTransferOutput {
		/** ReferenceID is the reference ID returned when simulating the bank transfer. */
		referenceId: string
	}

	/** SimulateCreateIndividualClientFromApplicantInput is the input for simulating
	 * the creation of an individual client from an applicant.
	 */
	export interface SimulateCreateIndividualClientFromApplicantInput {
		/** ApplicantID is the ID of the applicant to create the client from.
		 *
		 * Required.
		 */
		applicantId: string
	}

	/** SimulateCreateIndividualClientFromApplicantOutput is the response after
	 * simulating the creation of an individual client from an applicant.
	 */
	export interface SimulateCreateIndividualClientFromApplicantOutput {
		/** ClientID is the ID of the created client. */
		clientId: string
	}

	/** SimulatePortfolioRebalanceInput is the input for simulating a portfolio
	 * rebalance.
	 */
	export interface SimulatePortfolioRebalanceInput {
	}

	/** SimulatePortfolioRebalanceOutput is the response returned after successfully
	 * simulating a portfolio rebalance.
	 */
	export interface SimulatePortfolioRebalanceOutput {
	}

	/** SimulateSettlementBatchWithdrawalInput is the input for simulating Halogen
	 * completing a settlement batch for withdrawal requests.
	 */
	export interface SimulateSettlementBatchWithdrawalInput {
		/** Requests is the list of withdrawal requests to include in the settlement batch.
		 * A maximum of 200 requests can be included per batch.
		 *
		 * Required.
		 */
		requests: CreateSettlementBatchRequest[]
	}

	/** SimulateSettlementBatchWithdrawalOutput is the response after successfully
	 * simulating the completion of a withdrawal settlement batch.
	 */
	export interface SimulateSettlementBatchWithdrawalOutput {
		/** BatchID is the ID of the newly created settlement batch. */
		batchId: string
	}

	/** SimulateUpdateClientBankAccountStatusVerificationFailedInput is the input for
	 * simulating a failed client bank account verification.
	 */
	export interface SimulateUpdateClientBankAccountStatusVerificationFailedInput {
		/** ClientID is the ID of the client who owns the bank account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the client's account.
		 *
		 * Required.
		 */
		accountId: string
		/** BankAccountNumber is the bank account number whose verification failed.
		 *
		 * Required.
		 */
		bankAccountNumber: string
	}

	/** SimulateUpdateClientBankAccountStatusVerificationFailedOutput is the response
	 * after simulating a failed client bank account verification.
	 */
	export interface SimulateUpdateClientBankAccountStatusVerificationFailedOutput {
	}

	/** SimulateUpdateClientBankAccountStatusVerifiedInput is the input for simulating
	 * a client bank account being verified.
	 */
	export interface SimulateUpdateClientBankAccountStatusVerifiedInput {
		/** ClientID is the ID of the client who owns the bank account.
		 *
		 * Required.
		 */
		clientId: string
		/** AccountID is the ID of the client's account.
		 *
		 * Required.
		 */
		accountId: string
		/** BankAccountNumber is the bank account number to verify.
		 *
		 * Required.
		 */
		bankAccountNumber: string
	}

	/** SimulateUpdateClientBankAccountStatusVerifiedOutput is the response after
	 * simulating a client bank account being verified.
	 */
	export interface SimulateUpdateClientBankAccountStatusVerifiedOutput {
	}

	/** SimulateUpdateClientFollowUpStatusCancelledInput is the input for simulating
	 * the cancellation of a client follow-up request.
	 */
	export interface SimulateUpdateClientFollowUpStatusCancelledInput {
		/** FollowUpID is the ID of the follow-up request.
		 *
		 * Required.
		 */
		followUpId: string
		/** ClientID is the ID of the client associated with the follow-up request.
		 *
		 * Required.
		 */
		clientId: string
	}

	/** SimulateUpdateClientFollowUpStatusCancelledOutput is the response for a successful simulated cancellation. */
	export interface SimulateUpdateClientFollowUpStatusCancelledOutput {
	}

	/** SimulateUpdateClientRequestStatusApprovedInput is the input for simulating
	 * a client deposit or withdrawal request being approved.
	 */
	export interface SimulateUpdateClientRequestStatusApprovedInput {
		/** RequestIDs are the IDs of the deposit or withdrawal requests to approve.
		 *
		 * Required.
		 */
		requestIds: string[]
	}

	/** SimulateUpdateClientRequestStatusApprovedOutput is the response after
	 * simulating a client deposit or withdrawal request being approved.
	 */
	export interface SimulateUpdateClientRequestStatusApprovedOutput {
	}

	/** SimulateUpdateClientRequestStatusRefundedInput is the input for simulating
	 * a client deposit request being refunded.
	 */
	export interface SimulateUpdateClientRequestStatusRefundedInput {
		/** RequestID is the ID of the deposit request to refund.
		 *
		 * Required.
		 */
		requestId: string
		/** ToBankAccountNumber is the bank account number to which
		 * the refund is made.
		 *
		 * Required.
		 */
		toBankAccountNumber: string
		/** Remarks specifies additional information about the refund.
		 *
		 * Required.
		 */
		remarks: string
	}

	/** SimulateUpdateClientRequestStatusRefundedOutput is the response after
	 * simulating a client deposit request being refunded.
	 */
	export interface SimulateUpdateClientRequestStatusRefundedOutput {
	}

	/** SimulateUpdateClientRequestStatusRefundingInput is the input for simulating
	 * a client deposit request being marked as refunding.
	 */
	export interface SimulateUpdateClientRequestStatusRefundingInput {
		/** RequestID is the ID of the deposit request to refund.
		 *
		 * Required.
		 */
		requestId: string
		/** Remarks specifies the reason for refunding the deposit request.
		 *
		 * Required.
		 */
		remarks: string
	}

	/** SimulateUpdateClientRequestStatusRefundingOutput is the response after
	 * simulating a client deposit request being marked as refunding.
	 */
	export interface SimulateUpdateClientRequestStatusRefundingOutput {
	}

	/** SimulateUpdateClientRequestStatusSettledInput is the input for simulating
	 * a client deposit or withdrawal request being settled.
	 */
	export interface SimulateUpdateClientRequestStatusSettledInput {
		/** RequestID is the ID of the deposit or withdrawal request to settle.
		 * Only one request can be processed per call.
		 *
		 * Required.
		 */
		requestId: string
	}

	/** SimulateUpdateClientRequestStatusSettledOutput is the response after
	 * simulating a client deposit or withdrawal request being settled.
	 */
	export interface SimulateUpdateClientRequestStatusSettledOutput {
	}

	/** SimulateUpdateClientRequestStatusUnrefundedInput is the input for simulating
	 * the reversal of a client deposit refund request.
	 */
	export interface SimulateUpdateClientRequestStatusUnrefundedInput {
		/** RequestID is the ID of the deposit request for which
		 * the refund is to be reversed.
		 *
		 * Required.
		 */
		requestId: string
		/** Remarks specifies the reason for reversing the refund.
		 *
		 * Required.
		 */
		remarks: string
	}

	/** SimulateUpdateClientRequestStatusUnrefundedOutput is the response after
	 * simulating the reversal of a client deposit refund request.
	 */
	export interface SimulateUpdateClientRequestStatusUnrefundedOutput {
	}

	/** SimulateUpdateClientStatusApprovedInput is the input for simulating
	 * the approval of a client change request.
	 */
	export interface SimulateUpdateClientStatusApprovedInput {
		/** ClientID is the ID of the client whose status will be updated.
		 *
		 * Required.
		 */
		clientId: string
	}

	/** SimulateUpdateClientStatusApprovedOutput is the response after
	 * simulating the approval of a client change request.
	 */
	export interface SimulateUpdateClientStatusApprovedOutput {
	}

	/** SimulateUpdateClientStatusInput contains the information required
	 * to simulate updating a client's status.
	 */
	export interface SimulateUpdateClientStatusInput {
		/** ClientID is the ID of the client whose status will be updated.
		 *
		 * Required.
		 */
		clientId: string
		/** Status is the new status to assign to the client.
		 *
		 * Required.
		 */
		status: string
	}

	/** SimulateUpdateClientStatusOutput is the response after
	 * successfully simulating a client status update.
	 */
	export interface SimulateUpdateClientStatusOutput {
	}

	/** SimulateUpdateSettlementBatchStatusApprovedInput is the input for simulating
	 * the approval of settlement batches.
	 */
	export interface SimulateUpdateSettlementBatchStatusApprovedInput {
		/** BatchIDs is the list of settlement batch IDs to approve.
		 *
		 * Required.
		 */
		batchIds: string[]
		/** BankTransactionID is the ID of the bank transaction associated with the
		 * settlement batches.
		 *
		 * Required.
		 */
		bankTransactionId: string
	}

	/** SimulateUpdateSettlementBatchStatusApprovedOutput is the response after
	 * successfully simulating the approval of settlement batches.
	 */
	export interface SimulateUpdateSettlementBatchStatusApprovedOutput {
	}

	/** SuitabilityAssessment represents a client's investment suitability assessment. */
	export interface SuitabilityAssessment {
		/** InvestmentExperience describes the client's prior investment experience.
		 * Must be one of "limited", "basic", "considerable", or "extensive".
		 *
		 * Required.
		 */
		investmentExperience: string
		/** InvestmentObjective describes the client's investment goals.
		 * Must be one of "capitalPreservation", "income", "growthCapitalGain", or "aggressiveGrowth".
		 *
		 * Required.
		 */
		investmentObjective: string
		/** InvestmentHorizon describes how long the client plans to invest.
		 * Must be one of "lessThan1Year", "1To3Years", "3To5Years", or "moreThan5Years".
		 *
		 * Required.
		 */
		investmentHorizon: string
		/** CurrentInvestment describes the client's current portfolio status.
		 * Must be one of "cashFixedDeposits", "fixedIncomeSecurities", "properties", or "equitiesDerivatives".
		 *
		 * Required.
		 */
		currentInvestment: string
		/** ReturnExpectations describes the client's expected return and risk appetite.
		 * Must be one of "08040", "1208-05", "1812-10", or "3018-15".
		 *
		 * Required.
		 */
		returnExpectations: string
	}

	/** TaxResidencyDetail represents a client's tax residency record. */
	export interface TaxResidencyDetail {
		/** CountryTax specifies the country where the client is liable to pay tax.
		 *
		 * Required.
		 */
		countryTax: string
		/** TaxIdentificationNo specifies the client's tax identification number (TIN).
		 *
		 * [conditional] Required if the client has a TIN.
		 */
		taxIdentificationNo?: string
		/** TaxIdentificationUnavailableReason specifies why the TIN is unavailable.
		 *
		 * [conditional] Required if the client does not have a TIN.
		 */
		taxIdentificationUnavailableReason?: string
		/** OtherTaxIdentificationUnavailableReason specifies additional details if the reason is "others".
		 *
		 * [conditional] Required only if TaxIdentificationUnavailableReason is "others".
		 */
		otherTaxIdentificationUnavailableReason?: string
	}

	/** UpdateClientFollowUpFieldInput is the input for updating a client follow-up field. */
	export interface UpdateClientFollowUpFieldInput {
		/** ClientID is the ID of the client associated with the follow-up request.
		 *
		 * Required.
		 */
		clientId: string
		/** FollowUpID is the ID of the follow-up request.
		 *
		 * Required.
		 */
		followUpId: string
		/** Field is the name of the follow-up field to update.
		 *
		 * Required.
		 */
		field: string
		/** NewValue is the value to submit for the follow-up field.
		 * For fields that accept multiple values, provide a comma-separated string.
		 *
		 * Required.
		 */
		newValue: string
	}

	/** UpdateClientFollowUpFieldOutput is the response for a successful follow-up field update. */
	export interface UpdateClientFollowUpFieldOutput {
	}

	/** UpdateClientFollowUpStatusSubmittedInput is the input for submitting a client follow-up request. */
	export interface UpdateClientFollowUpStatusSubmittedInput {
		/** ClientID is the ID of the client associated with the follow-up request.
		 *
		 * Required.
		 */
		clientId: string
		/** FollowUpID is the ID of the follow-up request.
		 *
		 * Required.
		 */
		followUpId: string
	}

	/** UpdateClientFollowUpStatusSubmittedOutput is the response for a successful follow-up submission. */
	export interface UpdateClientFollowUpStatusSubmittedOutput {
	}

	/** UpdateClientProfileInput is the input for updating a client's profile. */
	export interface UpdateClientProfileInput {
		/** ClientID is the ID of the client whose profile is being updated.
		 *
		 * Required.
		 */
		clientId: string
		/** Ethnicity specifies the client's ethnicity. */
		ethnicity?: string
		/** OtherEthnicity specifies the client's ethnicity when Ethnicity is "other".
		 *
		 * [conditional] Required only if Ethnicity is "other".
		 */
		otherEthnicity?: string
		/** DomesticRinggitBorrowing specifies the client's domestic ringgit borrowing status. */
		domesticRinggitBorrowing?: string
		/** TaxResidency specifies the client's tax residency status. */
		taxResidency?: string
		/** TaxResidencyDetails specifies the client's tax residency details.
		 * Existing records are not modified.
		 *
		 * [conditional] Required only if TaxResidency is "multiple" or "nonMalaysia".
		 */
		taxResidencyDetails: TaxResidencyDetail[]
	}

	/** UpdateClientProfileOutput is the response for a successful client profile update. */
	export interface UpdateClientProfileOutput {
	}

	/** UpdateSettlementBatchStatusSubmittedInput is the input for submitting a
	 * settlement batch.
	 */
	export interface UpdateSettlementBatchStatusSubmittedInput {
		/** BatchID is the ID of the settlement batch to submit.
		 *
		 * Required.
		 */
		batchId: string
	}

	/** UpdateSettlementBatchStatusSubmittedOutput is the response after
	 * successfully submitting a settlement batch.
	 */
	export interface UpdateSettlementBatchStatusSubmittedOutput {
	}

	export interface RequestOptions {
		idempotencyKey?: string
	}

	export interface QueryOptions {
		/**
		* Enables strongly consistent reads.
		*
		* Defaults to false.
		*/
		consistentRead?: boolean
	}

	export interface HttpClientOptions {
		/**
		 * The keyId provided by the Partner portal when the API key is created.
		 * 
		 * Required.
		*/
		keyId: string
		/**
		 * The privateKeyPEM is the PEM format of either RSA or EC private key created on the client side. 
		 * 
		 * Required.
		*/
		privateKeyPEM: string
		/**
		 * The endpoint of which the server calls.
		 * 
		 * Optional, defaulted to production endpoint.
		 */
		endpoint?: string
		/**
		 * The jwtTtlSeconds is the JWT time-to-live since issuing it.
		 * 
		 * Optional, defaulted to 30 seconds.
		 */
		jwtTtlSeconds?: number
		/**
		 * The timeoutMilliseconds is the HTTP timeout duration.
		 * 
		 * Optional, defaulted to 10 seconds.
		 */
		timeoutMilliseconds?: number
		/**
		 * The debug reports whether the client should log debugging statements. It is helpful in development enviornment.
		 * 
		 * Avoid switching it on in production environment for security and performance reasons.
		 * 
		 * Optional, defaulted to false.
		 */
		debug?: boolean
	}

	export class HttpClient extends Signer {
		constructor(opts: HttpClientOptions) {
			super(opts.keyId, opts.privateKeyPEM, opts.endpoint, opts.jwtTtlSeconds, opts.timeoutMilliseconds, opts.debug)
		}
		/** CreateAccount creates a new client account and optionally a portfolio fund.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInsufficientAccess
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async createAccount(input: CreateAccountInput, options?: RequestOptions) : Promise<CreateAccountOutput> {
			return this.command<CreateAccountInput, CreateAccountOutput>("create_account", input, options)
		}

		/** CreateClientBankAccounts creates client bank accounts for the client.
		 *
		 * Bank account verification happens asynchronously. Listen for
		 * bank_account_verified webhook event or
		 * bank_account_verification_failed webhook event
		 * webhook events for the verification result.
		 *
		 * Errors:
		 *   - ErrAlreadyExists
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async createClientBankAccounts(input: CreateClientBankAccountsInput, options?: RequestOptions) : Promise<CreateClientBankAccountsOutput> {
			return this.command<CreateClientBankAccountsInput, CreateClientBankAccountsOutput>("create_client_bank_accounts", input, options)
		}

		/** CreateClientDocumentFromUrl creates client onboarding
		 * documents from one-time downloadable document links.
		 *
		 * Errors:
		 *   - ErrClientNotEligible
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async createClientDocumentFromUrl(input: CreateClientDocumentFromUrlInput, options?: RequestOptions) : Promise<CreateClientDocumentFromUrlOutput> {
			return this.command<CreateClientDocumentFromUrlInput, CreateClientDocumentFromUrlOutput>("create_client_document_from_url", input, options)
		}

		/** CreateDepositRequest creates a deposit request for a portfolio account.
		 *
		 * When the request is created, Halogen sends a
		 * deposit_request_created webhook event.
		 *
		 * Errors:
		 *   - ErrActionNotAllowedForAccountType
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async createDepositRequest(input: CreateDepositRequestInput, options?: RequestOptions) : Promise<CreateDepositRequestOutput> {
			return this.command<CreateDepositRequestInput, CreateDepositRequestOutput>("create_deposit_request", input, options)
		}

		/** CreateDuitnowPayment creates a DuitNow payment URL for a deposit request. Redirect your client to the returned URL to
		 * complete the payment with their selected bank.
		 *
		 * After the client returns from their bank, Halogen navigates the client to the DuitNow
		 * redirect URL configured in your Partner Portal, along with requestId and status as query parameters.
		 *
		 * For example, a successful deposit navigates the client to https://partner.example/duitnow/return?requestId=123&status=deposited.
		 *
		 * Errors:
		 *   - ErrDuitNowInvalidParameter
		 *   - ErrDuitNowUnavailable
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrMissingResource
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async createDuitnowPayment(input: CreateDuitnowPaymentInput, options?: RequestOptions) : Promise<CreateDuitnowPaymentOutput> {
			return this.command<CreateDuitnowPaymentInput, CreateDuitnowPaymentOutput>("create_duitnow_payment", input, options)
		}

		/** CreateIndividualClient creates an individual client or returns the existing
		 * client if one already exists.
		 *
		 * Halogen sends a client webhook event reflecting the client's current status.
		 * For a newly created pending client, Halogen sends a
		 * client_created webhook event.
		 *
		 * Errors:
		 *   - ErrAlreadyExists
		 *   - ErrClientNotEligible
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async createIndividualClient(input: CreateIndividualClientInput, options?: RequestOptions) : Promise<CreateIndividualClientOutput> {
			return this.command<CreateIndividualClientInput, CreateIndividualClientOutput>("create_individual_client", input, options)
		}

		/** CreateRequestCancellation cancels a pending portfolio request.
		 *
		 * When the request is cancelled, Halogen sends a
		 * deposit_request_cancelled webhook event
		 * or
		 * withdrawal_request_cancelled webhook event,
		 * depending on the request type.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrRequestCannotBeCancelled
		 *   - ErrUnauthorizedIPAddress
		 */
		async createRequestCancellation(input: CreateRequestCancellationInput, options?: RequestOptions) : Promise<CreateRequestCancellationOutput> {
			return this.command<CreateRequestCancellationInput, CreateRequestCancellationOutput>("create_request_cancellation", input, options)
		}

		/** CreateSettlementBatch creates a batch for grouping client deposit requests
		 * that will be paid together.
		 *
		 * Settlement batch lets you group multiple eligible client deposit requests and
		 * make a single lump-sum payment instead of paying each request individually.
		 *
		 * To use settlement batch:
		 *
		 * 1. Create a settlement batch (createSettlementBatch).
		 * 2. Add requests to the settlement batch (createSettlementBatchRequests).
		 * 3. Submit the settlement batch (updateSettlementBatchStatusSubmitted).
		 *
		 * You can make the bank transfer before or after completing these steps.
		 * Halogen matches the payment to the submitted batch after the payment is received and verified.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async createSettlementBatch(input: CreateSettlementBatchInput, options?: RequestOptions) : Promise<CreateSettlementBatchOutput> {
			return this.command<CreateSettlementBatchInput, CreateSettlementBatchOutput>("create_settlement_batch", input, options)
		}

		/** CreateSettlementBatchRequests adds client deposit requests to a settlement
		 * batch.
		 *
		 * Before adding requests, create a settlement batch (createSettlementBatch).
		 *
		 * Add all client transaction requests that should be covered by the same
		 * lump-sum payment. Only eligible pending deposit requests can be added, and
		 * the amount provided for each request must match the corresponding request
		 * amount.
		 *
		 * A maximum of 200 requests can be added per call. You can call this API
		 * multiple times before submitting the batch.
		 *
		 * When you've finished adding requests, submit the settlement batch (updateSettlementBatchStatusSubmitted).
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async createSettlementBatchRequests(input: CreateSettlementBatchRequestsInput, options?: RequestOptions) : Promise<CreateSettlementBatchRequestsOutput> {
			return this.command<CreateSettlementBatchRequestsInput, CreateSettlementBatchRequestsOutput>("create_settlement_batch_requests", input, options)
		}

		/** CreateSuitabilityAssessment creates a suitability assessment for the client.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async createSuitabilityAssessment(input: CreateSuitabilityAssessmentInput, options?: RequestOptions) : Promise<CreateSuitabilityAssessmentOutput> {
			return this.command<CreateSuitabilityAssessmentInput, CreateSuitabilityAssessmentOutput>("create_suitability_assessment", input, options)
		}

		/** CreateWithdrawalRequest creates a withdrawal request for a portfolio account.
		 *
		 * When the request is created, Halogen sends a
		 * withdrawal_request_created webhook event.
		 *
		 * Errors:
		 *   - ErrActionNotAllowedForAccountType
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInsufficientAccess
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async createWithdrawalRequest(input: CreateWithdrawalRequestInput, options?: RequestOptions) : Promise<CreateWithdrawalRequestOutput> {
			return this.command<CreateWithdrawalRequestInput, CreateWithdrawalRequestOutput>("create_withdrawal_request", input, options)
		}

		/** GetClientAccountPortfolioAllocationPerformance retrieves historical performance data for a specific portfolio allocation.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAccountExperience
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async getClientAccountPortfolioAllocationPerformance(input: GetClientAccountPortfolioAllocationPerformanceInput, options?: QueryOptions) : Promise<GetClientAccountPortfolioAllocationPerformanceOutput> {
			return this.query<GetClientAccountPortfolioAllocationPerformanceInput, GetClientAccountPortfolioAllocationPerformanceOutput>("get_client_account_portfolio_allocation_performance", input, options)
		}

		/** GetClientAccountStatement retrieves the PDF account statement for the specified month and year.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidDateRange
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async getClientAccountStatement(input: GetClientAccountStatementInput, options?: QueryOptions) : Promise<GetClientAccountStatementOutput> {
			return this.query<GetClientAccountStatementInput, GetClientAccountStatementOutput>("get_client_account_statement", input, options)
		}

		/** GetPortfolio retrieves a portfolio by ID for a given MR client and client.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async getPortfolio(input: GetPortfolioInput, options?: QueryOptions) : Promise<GetPortfolioOutput> {
			return this.query<GetPortfolioInput, GetPortfolioOutput>("get_portfolio", input, options)
		}

		/** GetSettlementBatch retrieves a settlement batch by its ID.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async getSettlementBatch(input: GetSettlementBatchInput, options?: QueryOptions) : Promise<GetSettlementBatchOutput> {
			return this.query<GetSettlementBatchInput, GetSettlementBatchOutput>("get_settlement_batch", input, options)
		}

		/** GetWebhookEvent retrieves the details of an existing webhook event.
		 *
		 * You can retrieve events even if delivery to your webhook endpoint failed.
		 * Only events associated with your partner account can be retrieved.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async getWebhookEvent(input: GetWebhookEventInput, options?: QueryOptions) : Promise<GetWebhookEventOutput> {
			return this.query<GetWebhookEventInput, GetWebhookEventOutput>("get_webhook_event", input, options)
		}

		/** ListBanks lists available banks.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listBanks(input: ListBanksInput, options?: QueryOptions) : Promise<ListBanksOutput> {
			return this.query<ListBanksInput, ListBanksOutput>("list_banks", input, options)
		}

		/** ListClientAccountPerformance lists historical performance data for one or more client accounts over a specified timeframe.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listClientAccountPerformance(input: ListClientAccountPerformanceInput, options?: QueryOptions) : Promise<ListClientAccountPerformanceOutput> {
			return this.query<ListClientAccountPerformanceInput, ListClientAccountPerformanceOutput>("list_client_account_performance", input, options)
		}

		/** ListClientAccountPortfolioAllocations lists portfolio allocation information for the specified client account.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAccountExperience
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listClientAccountPortfolioAllocations(input: ListClientAccountPortfolioAllocationsInput, options?: QueryOptions) : Promise<ListClientAccountPortfolioAllocationsOutput> {
			return this.query<ListClientAccountPortfolioAllocationsInput, ListClientAccountPortfolioAllocationsOutput>("list_client_account_portfolio_allocations", input, options)
		}

		/** ListClientAccountPortfolioRequests lists all portfolio transaction requests for a specific account with optional filtering and pagination.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAccountExperience
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listClientAccountPortfolioRequests(input: ListClientAccountPortfolioRequestsInput, options?: QueryOptions) : Promise<ListClientAccountPortfolioRequestsOutput> {
			return this.query<ListClientAccountPortfolioRequestsInput, ListClientAccountPortfolioRequestsOutput>("list_client_account_portfolio_requests", input, options)
		}

		/** ListClientAccounts lists all the accounts associated with the client.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInsufficientAccess
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listClientAccounts(input: ListClientAccountsInput, options?: QueryOptions) : Promise<ListClientAccountsOutput> {
			return this.query<ListClientAccountsInput, ListClientAccountsOutput>("list_client_accounts", input, options)
		}

		/** ListClientBankAccounts lists all bank accounts registered to the client that can be used for portfolio withdrawals.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listClientBankAccounts(input: ListClientBankAccountsInput, options?: QueryOptions) : Promise<ListClientBankAccountsOutput> {
			return this.query<ListClientBankAccountsInput, ListClientBankAccountsOutput>("list_client_bank_accounts", input, options)
		}

		/** ListClientFollowUps lists follow-up requests associated with the specified client, ordered from newest to oldest.
		 *
		 * If a follow-up request is pending, update the requested fields (updateClientFollowUpField) as applicable.
		 *
		 * Some follow-up fields are only applicable based on the values provided for other fields.
		 * For example, otherSourceOfWealth is only applicable when sourceOfWealth includes "other".
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listClientFollowUps(input: ListClientFollowUpsInput, options?: QueryOptions) : Promise<ListClientFollowUpsOutput> {
			return this.query<ListClientFollowUpsInput, ListClientFollowUpsOutput>("list_client_follow_ups", input, options)
		}

		/** ListClients lists clients referred by an MR client with optional filtering, sorting and pagination.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listClients(input: ListClientsInput, options?: QueryOptions) : Promise<ListClientsOutput> {
			return this.query<ListClientsInput, ListClientsOutput>("list_clients", input, options)
		}

		/** ListDepositConsents lists the consent items required for creating a deposit request.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrSuitabilityAssessmentRequired
		 *   - ErrUnauthorizedIPAddress
		 */
		async listDepositConsents(input: ListDepositConsentsInput, options?: QueryOptions) : Promise<ListDepositConsentsOutput> {
			return this.query<ListDepositConsentsInput, ListDepositConsentsOutput>("list_deposit_consents", input, options)
		}

		/** ListDuitnowBanks lists available DuitNow banks for creating a DuitNow payment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listDuitnowBanks(input: ListDuitnowBanksInput, options?: QueryOptions) : Promise<ListDuitnowBanksOutput> {
			return this.query<ListDuitnowBanksInput, ListDuitnowBanksOutput>("list_duitnow_banks", input, options)
		}

		/** ListNatureOfBusinesses lists the available nature of business values for creating an individual client.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listNatureOfBusinesses(input: ListNatureOfBusinessesInput, options?: QueryOptions) : Promise<ListNatureOfBusinessesOutput> {
			return this.query<ListNatureOfBusinessesInput, ListNatureOfBusinessesOutput>("list_nature_of_businesses", input, options)
		}

		/** ListPortfolioAssets lists portfolio assets available to the client.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listPortfolioAssets(input: ListPortfolioAssetsInput, options?: QueryOptions) : Promise<ListPortfolioAssetsOutput> {
			return this.query<ListPortfolioAssetsInput, ListPortfolioAssetsOutput>("list_portfolio_assets", input, options)
		}

		/** ListPortfolioFees returns the management and subscription fees for a client's portfolio.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listPortfolioFees(input: ListPortfolioFeesInput, options?: QueryOptions) : Promise<ListPortfolioFeesOutput> {
			return this.query<ListPortfolioFeesInput, ListPortfolioFeesOutput>("list_portfolio_fees", input, options)
		}

		/** ListPortfolioLimits lists the minimum and maximum deposit and withdrawal limits for a portfolio account.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAccountExperience
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listPortfolioLimits(input: ListPortfolioLimitsInput, options?: QueryOptions) : Promise<ListPortfolioLimitsOutput> {
			return this.query<ListPortfolioLimitsInput, ListPortfolioLimitsOutput>("list_portfolio_limits", input, options)
		}

		/** ListPortfolios lists portfolios available to a client for a given MR client.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listPortfolios(input: ListPortfoliosInput, options?: QueryOptions) : Promise<ListPortfoliosOutput> {
			return this.query<ListPortfoliosInput, ListPortfoliosOutput>("list_portfolios", input, options)
		}

		/** ListSettlementBatchRequests lists requests included in the specified settlement batches.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listSettlementBatchRequests(input: ListSettlementBatchRequestsInput, options?: QueryOptions) : Promise<ListSettlementBatchRequestsOutput> {
			return this.query<ListSettlementBatchRequestsInput, ListSettlementBatchRequestsOutput>("list_settlement_batch_requests", input, options)
		}

		/** ListSettlementBatches lists settlement batches available to the partner.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listSettlementBatches(input: ListSettlementBatchesInput, options?: QueryOptions) : Promise<ListSettlementBatchesOutput> {
			return this.query<ListSettlementBatchesInput, ListSettlementBatchesOutput>("list_settlement_batches", input, options)
		}

		/** ListWebhookEvents returns webhook events associated with your partner account.
		 *
		 * Events are returned in reverse chronological order, with the most recent
		 * events appearing first.
		 *
		 * You can filter events by notification type and creation date range.
		 * To retrieve additional events, pass the returned nextCursor as cursor
		 * in the next request while keeping the same filters.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidDateRange
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async listWebhookEvents(input: ListWebhookEventsInput, options?: QueryOptions) : Promise<ListWebhookEventsOutput> {
			return this.query<ListWebhookEventsInput, ListWebhookEventsOutput>("list_webhook_events", input, options)
		}

		/** SimulateClientFollowUp simulates a follow-up request with predefined fields for a pending client application.
		 *
		 * Upon successful creation, Halogen sends a client_followup webhook event.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateClientFollowUp(input: SimulateClientFollowUpInput, options?: RequestOptions) : Promise<SimulateClientFollowUpOutput> {
			return this.command<SimulateClientFollowUpInput, SimulateClientFollowUpOutput>("simulate_client_follow_up", input, options)
		}

		/** SimulateCompleteDuitnowPayment simulates completing a DuitNow payment for a
		 * deposit request.
		 *
		 * This simulation sends the same
		 * deposit_request_deposited webhook event
		 * as the production payment flow.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateCompleteDuitnowPayment(input: SimulateCompleteDuitnowPaymentInput, options?: RequestOptions) : Promise<SimulateCompleteDuitnowPaymentOutput> {
			return this.command<SimulateCompleteDuitnowPaymentInput, SimulateCompleteDuitnowPaymentOutput>("simulate_complete_duitnow_payment", input, options)
		}

		/** SimulateCreateBankTransfer simulates receiving a bank transfer for a
		 * settlement batch.
		 *
		 * In the spot environment, you can test the settlement batch flow
		 * without sending a real bank transfer.
		 *
		 * The bank transfer amount must match the total amount of the settlement batch
		 * or batches you want to pay. Use the returned reference ID to
		 * confirm the payment against the submitted batch or batches (simulateUpdateSettlementBatchStatusApproved).
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateCreateBankTransfer(input: SimulateCreateBankTransferInput, options?: RequestOptions) : Promise<SimulateCreateBankTransferOutput> {
			return this.command<SimulateCreateBankTransferInput, SimulateCreateBankTransferOutput>("simulate_create_bank_transfer", input, options)
		}

		/** SimulateCreateIndividualClientFromApplicant simulates creating an individual
		 * client after onboarding with Halogen Wallet.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateCreateIndividualClientFromApplicant(input: SimulateCreateIndividualClientFromApplicantInput, options?: RequestOptions) : Promise<SimulateCreateIndividualClientFromApplicantOutput> {
			return this.command<SimulateCreateIndividualClientFromApplicantInput, SimulateCreateIndividualClientFromApplicantOutput>("simulate_create_individual_client_from_applicant", input, options)
		}

		/** SimulatePortfolioRebalance simulates a portfolio rebalance.
		 *
		 * Deposit requests must be approved and settled before running the rebalance:
		 *
		 * 1. Approve the deposit request (simulateUpdateClientRequestStatusApproved).
		 * 2. Settle the deposit request (simulateUpdateClientRequestStatusSettled).
		 *
		 * Deposited funds that haven't been settled won't be included in the rebalance.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulatePortfolioRebalance(input: SimulatePortfolioRebalanceInput, options?: RequestOptions) : Promise<SimulatePortfolioRebalanceOutput> {
			return this.command<SimulatePortfolioRebalanceInput, SimulatePortfolioRebalanceOutput>("simulate_portfolio_rebalance", input, options)
		}

		/** SimulateSettlementBatchWithdrawal simulates Halogen completing a
		 * settlement batch for withdrawal requests.
		 *
		 * To complete a batch:
		 *
		 *  1. Create the withdrawal requests (createWithdrawalRequest).
		 *  2. Provide the withdrawal requests to include in the batch.
		 *  3. Halogen processes the batch and marks the included withdrawal requests as completed.
		 *
		 * When you simulate approval of the batch, all included withdrawal requests are marked as completed, and one
		 * settlement_batch_withdrawal_completed webhook event
		 * is sent for the batch.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateSettlementBatchWithdrawal(input: SimulateSettlementBatchWithdrawalInput, options?: RequestOptions) : Promise<SimulateSettlementBatchWithdrawalOutput> {
			return this.command<SimulateSettlementBatchWithdrawalInput, SimulateSettlementBatchWithdrawalOutput>("simulate_settlement_batch_withdrawal", input, options)
		}

		/** SimulateUpdateClientBankAccountStatusVerificationFailed simulates marking a
		 * client's bank account verification as failed.
		 *
		 * This simulation sends the same
		 * bank_account_verification_failed webhook event
		 * as the production verification flow.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateUpdateClientBankAccountStatusVerificationFailed(input: SimulateUpdateClientBankAccountStatusVerificationFailedInput, options?: RequestOptions) : Promise<SimulateUpdateClientBankAccountStatusVerificationFailedOutput> {
			return this.command<SimulateUpdateClientBankAccountStatusVerificationFailedInput, SimulateUpdateClientBankAccountStatusVerificationFailedOutput>("simulate_update_client_bank_account_status_verification_failed", input, options)
		}

		/** SimulateUpdateClientBankAccountStatusVerified simulates updating a client
		 * bank account status to verified.
		 *
		 * This simulation sends the same
		 * bank_account_verified webhook event
		 * as the production verification flow.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateUpdateClientBankAccountStatusVerified(input: SimulateUpdateClientBankAccountStatusVerifiedInput, options?: RequestOptions) : Promise<SimulateUpdateClientBankAccountStatusVerifiedOutput> {
			return this.command<SimulateUpdateClientBankAccountStatusVerifiedInput, SimulateUpdateClientBankAccountStatusVerifiedOutput>("simulate_update_client_bank_account_status_verified", input, options)
		}

		/** SimulateUpdateClientFollowUpStatusCancelled simulates the cancellation of a client follow-up request.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateUpdateClientFollowUpStatusCancelled(input: SimulateUpdateClientFollowUpStatusCancelledInput, options?: RequestOptions) : Promise<SimulateUpdateClientFollowUpStatusCancelledOutput> {
			return this.command<SimulateUpdateClientFollowUpStatusCancelledInput, SimulateUpdateClientFollowUpStatusCancelledOutput>("simulate_update_client_follow_up_status_cancelled", input, options)
		}

		/** SimulateUpdateClientRequestStatusApproved simulates approving a client deposit
		 * or withdrawal request.
		 *
		 * To approve a deposit request:
		 *
		 * 1. Create a deposit request (createDepositRequest).
		 * 2. Create a DuitNow payment (createDuitnowPayment).
		 * 3. Complete the DuitNow payment (simulateCompleteDuitnowPayment).
		 * 4. Approve the request (simulateUpdateClientRequestStatusApproved).
		 *
		 * To approve a withdrawal request:
		 *
		 * 1. Create a withdrawal request (createWithdrawalRequest).
		 * 2. Approve the request (simulateUpdateClientRequestStatusApproved).
		 * 3. Receives withdrawal_request_processing webhook event.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateUpdateClientRequestStatusApproved(input: SimulateUpdateClientRequestStatusApprovedInput, options?: RequestOptions) : Promise<SimulateUpdateClientRequestStatusApprovedOutput> {
			return this.command<SimulateUpdateClientRequestStatusApprovedInput, SimulateUpdateClientRequestStatusApprovedOutput>("simulate_update_client_request_status_approved", input, options)
		}

		/** SimulateUpdateClientRequestStatusRefunded simulates completing a refund
		 * for a client deposit request.
		 *
		 * To complete a refund for a deposit request:
		 *
		 * 1. Create a deposit request (createDepositRequest).
		 * 2. Create a DuitNow payment (createDuitnowPayment).
		 * 3. Complete the DuitNow payment (simulateCompleteDuitnowPayment).
		 * 4. Mark the request as refunding (simulateUpdateClientRequestStatusRefunding).
		 * 5. Mark the request as refunded (simulateUpdateClientRequestStatusRefunded).
		 * 6. Receives deposit_request_refunded webhook event.
		 *
		 * Only one request can be processed per call.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateUpdateClientRequestStatusRefunded(input: SimulateUpdateClientRequestStatusRefundedInput, options?: RequestOptions) : Promise<SimulateUpdateClientRequestStatusRefundedOutput> {
			return this.command<SimulateUpdateClientRequestStatusRefundedInput, SimulateUpdateClientRequestStatusRefundedOutput>("simulate_update_client_request_status_refunded", input, options)
		}

		/** SimulateUpdateClientRequestStatusRefunding simulates marking a client
		 * deposit request as refunding.
		 *
		 * To initiate a refund for a deposit request:
		 *
		 * 1. Create a deposit request (createDepositRequest).
		 * 2. Create a DuitNow payment (createDuitnowPayment).
		 * 3. Complete the DuitNow payment (simulateCompleteDuitnowPayment).
		 * 4. Mark the request as refunding (simulateUpdateClientRequestStatusRefunding).
		 * 5. Receives deposit_request_refunding webhook event.
		 *
		 * Only one request can be processed per call.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateUpdateClientRequestStatusRefunding(input: SimulateUpdateClientRequestStatusRefundingInput, options?: RequestOptions) : Promise<SimulateUpdateClientRequestStatusRefundingOutput> {
			return this.command<SimulateUpdateClientRequestStatusRefundingInput, SimulateUpdateClientRequestStatusRefundingOutput>("simulate_update_client_request_status_refunding", input, options)
		}

		/** SimulateUpdateClientRequestStatusSettled simulates settling a client deposit
		 * or withdrawal request.
		 *
		 * To settle a deposit request:
		 *
		 * 1. Create a deposit request (createDepositRequest).
		 * 2. Create a DuitNow payment (createDuitnowPayment).
		 * 3. Complete the DuitNow payment (simulateCompleteDuitnowPayment).
		 * 4. Approve the request (simulateUpdateClientRequestStatusApproved).
		 * 5. Settle the request (simulateUpdateClientRequestStatusSettled).
		 *
		 * To settle a withdrawal request:
		 *
		 * 1. Create a withdrawal request (createWithdrawalRequest).
		 * 2. Approve the request (simulateUpdateClientRequestStatusApproved).
		 * 3. Settle the request (simulateUpdateClientRequestStatusSettled).
		 *
		 * This simulation sends a
		 * deposit_request_completed webhook event
		 * for deposits, or a
		 * withdrawal_request_completed webhook event
		 * for withdrawals.
		 *
		 * Only one request can be processed per call.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrActionNotAllowedForAccountType
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateUpdateClientRequestStatusSettled(input: SimulateUpdateClientRequestStatusSettledInput, options?: RequestOptions) : Promise<SimulateUpdateClientRequestStatusSettledOutput> {
			return this.command<SimulateUpdateClientRequestStatusSettledInput, SimulateUpdateClientRequestStatusSettledOutput>("simulate_update_client_request_status_settled", input, options)
		}

		/** SimulateUpdateClientRequestStatusUnrefunded simulates cancelling
		 * a pending refund for a client deposit request.
		 *
		 * To cancel a pending refund for a deposit request:
		 *
		 * 1. Create a deposit request (createDepositRequest).
		 * 2. Create a DuitNow payment (createDuitnowPayment).
		 * 3. Complete the DuitNow payment (simulateCompleteDuitnowPayment).
		 * 4. Mark the request as refunding (simulateUpdateClientRequestStatusRefunding).
		 * 5. Cancel the refund (simulateUpdateClientRequestStatusUnrefunded).
		 * 6. Receives deposit_request_unrefunded webhook event.
		 *
		 * Only one request can be processed per call.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateUpdateClientRequestStatusUnrefunded(input: SimulateUpdateClientRequestStatusUnrefundedInput, options?: RequestOptions) : Promise<SimulateUpdateClientRequestStatusUnrefundedOutput> {
			return this.command<SimulateUpdateClientRequestStatusUnrefundedInput, SimulateUpdateClientRequestStatusUnrefundedOutput>("simulate_update_client_request_status_unrefunded", input, options)
		}

		/** SimulateUpdateClientStatus simulates updating a client's status
		 * to the specified value.
		 *
		 * This simulation allows testing client status transitions without
		 * going through the production approval process.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateUpdateClientStatus(input: SimulateUpdateClientStatusInput, options?: RequestOptions) : Promise<SimulateUpdateClientStatusOutput> {
			return this.command<SimulateUpdateClientStatusInput, SimulateUpdateClientStatusOutput>("simulate_update_client_status", input, options)
		}

		/** SimulateUpdateClientStatusApproved simulates approving a client and updating
		 * the client status to active.
		 *
		 * This simulation sends the same
		 * client_activated webhook event
		 * as the production approval flow.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Deprecated: Use SimulateUpdateClientStatus instead.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateUpdateClientStatusApproved(input: SimulateUpdateClientStatusApprovedInput, options?: RequestOptions) : Promise<SimulateUpdateClientStatusApprovedOutput> {
			return this.command<SimulateUpdateClientStatusApprovedInput, SimulateUpdateClientStatusApprovedOutput>("simulate_update_client_status_approved", input, options)
		}

		/** SimulateUpdateSettlementBatchStatusApproved simulates confirming payment for
		 * one or more submitted settlement batches.
		 *
		 * To confirm a settlement batch payment:
		 *
		 * 1. Submit the settlement batch (updateSettlementBatchStatusSubmitted).
		 * 2. Simulate receiving the bank transfer (simulateCreateBankTransfer).
		 * 3. Confirm the payment (simulateUpdateSettlementBatchStatusApproved).
		 *
		 * Confirming the payment associates the bank transaction with the selected
		 * batches and updates the statuses of the client deposit requests included in
		 * them.
		 *
		 * A settlement_batch_deposit_completed webhook event
		 * is sent once per settlement batch, containing all deposit requests included
		 * in that batch, matching the production payment flow.
		 *
		 * [info] This API is available only in the spot environment.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async simulateUpdateSettlementBatchStatusApproved(input: SimulateUpdateSettlementBatchStatusApprovedInput, options?: RequestOptions) : Promise<SimulateUpdateSettlementBatchStatusApprovedOutput> {
			return this.command<SimulateUpdateSettlementBatchStatusApprovedInput, SimulateUpdateSettlementBatchStatusApprovedOutput>("simulate_update_settlement_batch_status_approved", input, options)
		}

		/** UpdateClientFollowUpField updates a field associated with a client follow-up request.
		 *
		 * To complete a client follow-up request:
		 *
		 *  1. List client follow-ups (listClientFollowUps) to retrieve the follow-up ID and requested fields.
		 *  2. Update each applicable follow-up field individually.
		 *  3. Once all applicable fields have been updated, submit the follow-up request (updateClientFollowUpStatusSubmitted).
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async updateClientFollowUpField(input: UpdateClientFollowUpFieldInput, options?: RequestOptions) : Promise<UpdateClientFollowUpFieldOutput> {
			return this.command<UpdateClientFollowUpFieldInput, UpdateClientFollowUpFieldOutput>("update_client_follow_up_field", input, options)
		}

		/** UpdateClientFollowUpStatusSubmitted submits a client follow-up request.
		 *
		 * Before submitting, update the applicable follow-up fields (updateClientFollowUpField).
		 * Upon successful submission, the follow-up request is marked as "completed".
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async updateClientFollowUpStatusSubmitted(input: UpdateClientFollowUpStatusSubmittedInput, options?: RequestOptions) : Promise<UpdateClientFollowUpStatusSubmittedOutput> {
			return this.command<UpdateClientFollowUpStatusSubmittedInput, UpdateClientFollowUpStatusSubmittedOutput>("update_client_follow_up_status_submitted", input, options)
		}

		/** UpdateClientProfile updates a client's profile.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInsufficientAccess
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async updateClientProfile(input: UpdateClientProfileInput, options?: RequestOptions) : Promise<UpdateClientProfileOutput> {
			return this.command<UpdateClientProfileInput, UpdateClientProfileOutput>("update_client_profile", input, options)
		}

		/** UpdateSettlementBatchStatusSubmitted submits a settlement batch for payment
		 * review.
		 *
		 * Before submitting the batch, make sure you've
		 * added all intended client deposit requests (createSettlementBatchRequests).
		 *
		 * Submitting the batch finalizes its requests so that the lump-sum payment can
		 * be matched against the batch.
		 *
		 * After submitting the batch, you can simulate Halogen approving it (simulateUpdateSettlementBatchStatusApproved).
		 *
		 * After the payment is received and verified, the statuses of the client
		 * deposit requests included in the batch are updated accordingly.
		 *
		 * Errors:
		 *   - ErrExpiredApiKey
		 *   - ErrExpiredAuthToken
		 *   - ErrInternal
		 *   - ErrInvalidAuthSignature
		 *   - ErrInvalidAuthToken
		 *   - ErrInvalidHeader
		 *   - ErrInvalidParameter
		 *   - ErrInvalidPublicKey
		 *   - ErrInvalidRoute
		 *   - ErrMissingHeader
		 *   - ErrMissingParameter
		 *   - ErrOperationNotAllowed
		 *   - ErrRateLimitExceeded
		 *   - ErrUnauthorizedIPAddress
		 */
		async updateSettlementBatchStatusSubmitted(input: UpdateSettlementBatchStatusSubmittedInput, options?: RequestOptions) : Promise<UpdateSettlementBatchStatusSubmittedOutput> {
			return this.command<UpdateSettlementBatchStatusSubmittedInput, UpdateSettlementBatchStatusSubmittedOutput>("update_settlement_batch_status_submitted", input, options)
		}

	}

}
