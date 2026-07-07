import { Customer } from '../types';

/**
 * Customer Service - Handles all customer-related operations
 */
class CustomerService {
  private customers: Customer[] = [];
  private nextCustomerId = 1;

  constructor() {
    this.initializeSampleCustomers();
  }

  /**
   * Initialize sample customers for demonstration
   */
  private initializeSampleCustomers(): void {
    const sampleCustomers: Customer[] = [
      {
        id: 'customer-001',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phoneNumber: '+1-555-0101',
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'United States',
        dateOfBirth: new Date('1990-01-15'),
        nationality: 'American',
        identityType: 'Passport',
        identityNumber: 'US123456789',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'customer-002',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@example.com',
        phoneNumber: '+1-555-0102',
        address: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        postalCode: '90001',
        country: 'United States',
        dateOfBirth: new Date('1985-05-20'),
        nationality: 'American',
        identityType: 'Driver License',
        identityNumber: 'CA987654321',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    this.customers = sampleCustomers;
  }

  /**
   * Create a new customer
   */
  createCustomer(
    customerData: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>
  ): Customer {
    // Validate email uniqueness
    if (this.customers.some((c) => c.email === customerData.email)) {
      throw new Error('Email already registered');
    }

    const newCustomer: Customer = {
      ...customerData,
      id: `customer-${this.nextCustomerId++}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.customers.push(newCustomer);
    return newCustomer;
  }

  /**
   * Get all customers
   */
  getAllCustomers(): Customer[] {
    return [...this.customers];
  }

  /**
   * Get customer by ID
   */
  getCustomerById(customerId: string): Customer | undefined {
    return this.customers.find((c) => c.id === customerId);
  }

  /**
   * Get customer by email
   */
  getCustomerByEmail(email: string): Customer | undefined {
    return this.customers.find((c) => c.email === email);
  }

  /**
   * Update customer information
   */
  updateCustomer(customerId: string, updates: Partial<Customer>): Customer | null {
    const customer = this.customers.find((c) => c.id === customerId);
    if (!customer) {
      return null;
    }

    // Check email uniqueness if email is being updated
    if (
      updates.email &&
      updates.email !== customer.email &&
      this.customers.some((c) => c.email === updates.email)
    ) {
      throw new Error('Email already registered');
    }

    Object.assign(customer, updates, { updatedAt: new Date() });
    return customer;
  }
}

export default new CustomerService();
